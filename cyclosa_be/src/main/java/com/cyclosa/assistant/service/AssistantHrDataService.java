package com.cyclosa.assistant.service;

import com.cyclosa.asset.entity.AssetAssignment;
import com.cyclosa.asset.repository.AssetAssignmentRepository;
import com.cyclosa.attendance.dto.request.DailyRecordFilter;
import com.cyclosa.attendance.dto.response.DailyAttendanceRecordResponse;
import com.cyclosa.attendance.service.AttendanceService;
import com.cyclosa.contract.entity.Contract;
import com.cyclosa.contract.repository.ContractRepository;
import com.cyclosa.document.entity.Document;
import com.cyclosa.document.repository.DocumentRepository;
import com.cyclosa.employee.entity.Employee;
import com.cyclosa.employee.repository.EmployeeRepository;
import com.cyclosa.leave.dto.request.LeaveRequestFilter;
import com.cyclosa.leave.entity.LeaveRequest;
import com.cyclosa.leave.enums.LeaveRequestStatus;
import com.cyclosa.leave.repository.LeaveRequestRepository;
import com.cyclosa.leave.service.LeaveBalanceService;
import com.cyclosa.leave.service.LeaveRequestService;
import com.cyclosa.organization.entity.Department;
import com.cyclosa.organization.repository.DepartmentRepository;
import com.cyclosa.payroll.dto.response.PayslipResponse;
import com.cyclosa.payroll.service.PayslipService;
import com.cyclosa.performance.entity.PerformanceReview;
import com.cyclosa.performance.repository.PerformanceReviewRepository;
import com.cyclosa.recruitment.entity.Application;
import com.cyclosa.recruitment.entity.JobOpening;
import com.cyclosa.recruitment.enums.JobOpeningStatus;
import com.cyclosa.recruitment.repository.ApplicationRepository;
import com.cyclosa.recruitment.repository.JobOpeningRepository;
import com.cyclosa.reward.entity.RewardDecision;
import com.cyclosa.reward.repository.RewardDecisionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssistantHrDataService {

    private static final ZoneId BUSINESS_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");
    private static final Pattern MONTH = Pattern.compile("tháng\\s+(1[0-2]|0?[1-9])(?!\\d)");
    private static final Pattern YEAR = Pattern.compile("(?:năm\\s+|/)(20\\d{2})");

    private final LeaveBalanceService leaveBalanceService;
    private final AttendanceService attendanceService;
    private final PayslipService payslipService;
    private final LeaveRequestService leaveRequestService;
    private final LeaveRequestRepository leaveRequestRepository;
    private final ContractRepository contractRepository;
    private final AssetAssignmentRepository assetAssignmentRepository;
    private final PerformanceReviewRepository performanceReviewRepository;
    private final RewardDecisionRepository rewardDecisionRepository;
    private final DocumentRepository documentRepository;
    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final JobOpeningRepository jobOpeningRepository;
    private final ApplicationRepository applicationRepository;

    public Map<String, Object> findOwnData(String function, String query) {
        return findData(function, query, null, null);
    }

    public Map<String, Object> findData(String function, String query, UUID companyId, UUID employeeId) {
        String normalized = query.toLowerCase(Locale.ROOT);
        YearMonth now = YearMonth.now(BUSINESS_ZONE);
        YearMonth period = normalized.contains("tháng trước") ? now.minusMonths(1) : now;
        var month = MONTH.matcher(normalized);
        var year = YEAR.matcher(normalized);
        if (month.find()) period = period.withMonth(Integer.parseInt(month.group(1)));
        if (year.find()) period = period.withYear(Integer.parseInt(year.group(1)));
        else if (normalized.contains("năm trước") && !normalized.contains("tháng trước")) period = period.minusYears(1);

        return switch (function) {
            case "get_my_leave_balance" -> employeeId != null ? leave(period.getYear()) : Map.of();
            case "get_my_attendance_summary" -> employeeId != null ? attendance(period) : Map.of();
            case "get_my_payslip_overview" -> employeeId != null ? payslip(
                    normalized.contains("tháng") || year.reset().find() ? period : null) : Map.of();
            case "get_pending_approvals_count" -> employeeId != null ? pendingLeave(normalized) : Map.of();
            case "get_my_contracts_summary" -> employeeId != null ? myContracts(employeeId) : Map.of();
            case "get_my_assets_assigned" -> employeeId != null ? myAssets(employeeId) : Map.of();
            case "get_my_performance_summary" -> employeeId != null ? myPerformance(employeeId) : Map.of();
            case "get_my_rewards_summary" -> employeeId != null ? myRewards(employeeId) : Map.of();
            case "get_my_documents_summary" -> employeeId != null ? myDocuments(employeeId) : Map.of();
            case "get_team_leave_status" -> companyId != null ? teamLeaveStatus(companyId) : Map.of();
            case "get_headcount_by_department" -> companyId != null ? headcountByDepartment(companyId) : Map.of();
            case "get_recruitment_pipeline_status" -> companyId != null ? recruitmentPipeline(companyId) : Map.of();
            case "get_contract_expiring_summary" -> companyId != null ? contractExpiringSummary(companyId) : Map.of();
            case "get_company_holidays" -> companyHolidays(period.getYear());
            default -> Map.of();
        };
    }

    private Map<String, Object> pendingLeave(String query) {
        if (!query.contains("nghỉ") && !query.contains("phép") && !query.contains("đơn")) return Map.of();
        var filter = new LeaveRequestFilter();
        filter.setStatus(LeaveRequestStatus.PENDING_APPROVAL);
        long pending = leaveRequestService.getMyLeaveRequests(filter).getPagination().getTotal();
        return result("Đơn nghỉ phép cá nhân",
                Map.of("Số đơn đang chờ duyệt", pending));
    }

    private Map<String, Object> leave(int year) {
        var balances = leaveBalanceService.getMyBalances(year);
        Map<String, Object> values = new LinkedHashMap<>();
        List<Map<String, Object>> chartItems = new ArrayList<>();
        for (var balance : balances) {
            values.put(balance.getLeaveTypeName(),
                    "còn " + amount(balance.getRemainingDays()) + " ngày, đã dùng "
                            + amount(balance.getUsedDays()) + " ngày, đang chờ duyệt "
                            + amount(balance.getPendingDays()) + " ngày");
            chartItems.add(chartItem(balance.getLeaveTypeName() + " (còn lại)",
                    balance.getRemainingDays() != null ? balance.getRemainingDays().doubleValue() : 0));
        }
        return result(balances.isEmpty() ? "Chưa có bản ghi quỹ phép năm " + year + "."
                : "Quỹ phép cá nhân năm " + year, values, "Quỹ phép còn lại năm " + year + " (ngày)", "horizontal_bar", chartItems);
    }

    private Map<String, Object> attendance(YearMonth period) {
        var filter = new DailyRecordFilter();
        filter.setStartDate(period.atDay(1));
        filter.setEndDate(period.atEndOfMonth());
        filter.setSize(31);
        var records = attendanceService.getMyDailyRecords(filter).getItems();
        if (records.isEmpty()) return result("Chưa có ngày công cho kỳ " + period + ".", Map.of());

        BigDecimal credit = records.stream().map(DailyAttendanceRecordResponse::getWorkCredit)
                .filter(Objects::nonNull).reduce(BigDecimal.ZERO, BigDecimal::add);
        long late = records.stream().filter(row -> row.getLateMinutes() != null && row.getLateMinutes() > 0).count();
        long early = records.stream().filter(row -> row.getEarlyMinutes() != null && row.getEarlyMinutes() > 0).count();
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Công được ghi nhận", amount(credit));
        values.put("Số ngày đi muộn", late);
        values.put("Số ngày về sớm", early);

        List<Map<String, Object>> chartItems = List.of(
                chartItem("Công ghi nhận", credit.doubleValue()),
                chartItem("Ngày đi muộn", late),
                chartItem("Ngày về sớm", early)
        );
        return result("Bảng công cá nhân kỳ " + period, values, "Thống kê chấm công kỳ " + period, "horizontal_bar", chartItems);
    }

    private Map<String, Object> payslip(YearMonth period) {
        return payslipService.getMyPayslips().stream()
                .filter(slip -> period == null || (slip.getStartDate() != null && slip.getEndDate() != null
                        && !slip.getStartDate().isAfter(period.atEndOfMonth()) && !slip.getEndDate().isBefore(period.atDay(1))))
                .findFirst().map(this::payslipResult)
                .orElseGet(() -> result("Chưa có phiếu lương cá nhân" + (period == null ? "." : " cho kỳ " + period + "."), Map.of()));
    }

    private Map<String, Object> payslipResult(PayslipResponse slip) {
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Lương gross", amount(slip.getGrossSalary()) + " VNĐ");
        values.put("Tổng phụ cấp", amount(slip.getTotalAllowances()) + " VNĐ");
        values.put("Thực lĩnh", amount(slip.getNetSalary()) + " VNĐ");

        List<Map<String, Object>> chartItems = new ArrayList<>();
        if (slip.getGrossSalary() != null) chartItems.add(chartItem("Lương gross (VNĐ)", slip.getGrossSalary().doubleValue()));
        if (slip.getTotalAllowances() != null) chartItems.add(chartItem("Tổng phụ cấp (VNĐ)", slip.getTotalAllowances().doubleValue()));
        if (slip.getNetSalary() != null) chartItems.add(chartItem("Thực lĩnh (VNĐ)", slip.getNetSalary().doubleValue()));

        return result("Phiếu lương cá nhân kỳ " + slip.getPayrollPeriodName(), values,
                "Cơ cấu thu nhập kỳ " + slip.getPayrollPeriodName(), "bar", chartItems);
    }

    private Map<String, Object> myContracts(UUID employeeId) {
        List<Contract> contracts = contractRepository.findByEmployeeIdOrderByStartDateDesc(employeeId);
        if (contracts.isEmpty()) {
            return result("Chưa có hợp đồng lao động nào được ghi nhận.", Map.of());
        }
        Contract latest = contracts.get(0);
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Số hợp đồng mới nhất", latest.getContractNo());
        values.put("Loại hợp đồng", latest.getContractType().name());
        values.put("Trạng thái", latest.getStatus().name());
        values.put("Ngày bắt đầu", latest.getStartDate() != null ? latest.getStartDate().toString() : "chưa có");
        values.put("Ngày kết thúc", latest.getEndDate() != null ? latest.getEndDate().toString() : "Không xác định thời hạn");
        values.put("Tổng số hợp đồng đã ký", contracts.size());
        return result("Thông tin hợp đồng lao động cá nhân", values);
    }

    private Map<String, Object> myAssets(UUID employeeId) {
        List<AssetAssignment> assignments = assetAssignmentRepository
                .findAllByEmployeeIdAndReturnedAtIsNullOrderByAssignedAtDesc(employeeId);
        if (assignments.isEmpty()) {
            return result("Hiện tại bạn chưa được cấp phát tài sản nào.", Map.of());
        }
        Map<String, Object> values = new LinkedHashMap<>();
        Map<String, Long> byCategory = new LinkedHashMap<>();
        for (AssetAssignment assignment : assignments) {
            String assetName = assignment.getAsset() != null ? assignment.getAsset().getName() : "Tài sản";
            String categoryName = (assignment.getAsset() != null && assignment.getAsset().getCategory() != null)
                    ? assignment.getAsset().getCategory().getName()
                    : "Khác";
            String assignedDate = assignment.getAssignedAt() != null
                    ? assignment.getAssignedAt().toLocalDate().toString()
                    : "chưa rõ";
            values.put(assetName, categoryName + " (cấp ngày " + assignedDate + ")");
            byCategory.merge(categoryName, 1L, Long::sum);
        }
        List<Map<String, Object>> chartItems = byCategory.entrySet().stream()
                .map(e -> chartItem(e.getKey(), e.getValue()))
                .toList();
        return result("Tài sản đang được cấp phát (" + assignments.size() + " thiết bị)", values,
                "Phân bổ tài sản theo danh mục", "donut", chartItems);
    }

    private Map<String, Object> myPerformance(UUID employeeId) {
        List<PerformanceReview> reviews = performanceReviewRepository.findAllByEmployeeIdWithDetails(employeeId);
        if (reviews.isEmpty()) {
            return result("Chưa có dữ liệu đánh giá hiệu suất cá nhân.", Map.of());
        }
        Map<String, Object> values = new LinkedHashMap<>();
        List<Map<String, Object>> chartItems = new ArrayList<>();
        for (PerformanceReview review : reviews) {
            String cycleName = review.getCycle() != null ? review.getCycle().getName() : "Kỳ đánh giá";
            String scoreStr = review.getFinalScore() != null ? amount(review.getFinalScore()) : "chưa chấm điểm";
            String ratingStr = review.getFinalRating() != null ? review.getFinalRating().name() : review.getStatus().name();
            values.put(cycleName, "Điểm: " + scoreStr + " (" + ratingStr + ")");
            if (review.getFinalScore() != null) {
                chartItems.add(chartItem(cycleName, review.getFinalScore().doubleValue()));
            }
        }
        return result("Kết quả đánh giá hiệu suất cá nhân", values,
                "Điểm hiệu suất qua các kỳ", "line", chartItems);
    }

    private Map<String, Object> myRewards(UUID employeeId) {
        List<RewardDecision> rewards = rewardDecisionRepository.findAllByEmployeeIdOrderByDecisionDateDesc(employeeId);
        if (rewards.isEmpty()) {
            return result("Chưa có quyết định khen thưởng nào được ghi nhận.", Map.of());
        }
        Map<String, Object> values = new LinkedHashMap<>();
        List<Map<String, Object>> chartItems = new ArrayList<>();
        for (RewardDecision reward : rewards) {
            String dateStr = reward.getDecisionDate() != null ? reward.getDecisionDate().toString() : "chưa rõ";
            String amtStr = reward.getAmount() != null ? amount(reward.getAmount()) + " VNĐ" : "Hiện vật/Danh hiệu";
            values.put(reward.getTitle(), amtStr + " (ngày " + dateStr + ")");
            if (reward.getAmount() != null) {
                chartItems.add(chartItem(reward.getTitle(), reward.getAmount().doubleValue()));
            }
        }
        return result("Lịch sử khen thưởng cá nhân (" + rewards.size() + " quyết định)", values,
                "Giá trị khen thưởng (VNĐ)", "bar", chartItems);
    }

    private Map<String, Object> myDocuments(UUID employeeId) {
        List<Document> documents = documentRepository.findAllByEmployeeId(employeeId);
        if (documents.isEmpty()) {
            return result("Chưa có tài liệu hồ sơ cá nhân nào trên hệ thống.", Map.of());
        }
        Map<String, Long> byStatus = documents.stream()
                .collect(Collectors.groupingBy(doc -> doc.getStatus().name(), LinkedHashMap::new, Collectors.counting()));
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Tổng số tài liệu", documents.size());
        byStatus.forEach((status, count) -> values.put("Trạng thái " + status, count + " tài liệu"));

        List<Map<String, Object>> chartItems = byStatus.entrySet().stream()
                .map(e -> chartItem(e.getKey(), e.getValue()))
                .toList();
        return result("Thống kê hồ sơ tài liệu cá nhân", values,
                "Tài liệu cá nhân theo trạng thái", "donut", chartItems);
    }

    private Map<String, Object> teamLeaveStatus(UUID companyId) {
        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        List<Employee> employees = employeeRepository.findAllByCompanyId(companyId);
        if (employees.isEmpty()) {
            return result("Chưa có dữ liệu nhân sự trong công ty.", Map.of());
        }
        Map<UUID, String> empNames = employees.stream()
                .collect(Collectors.toMap(Employee::getId, Employee::getFullName, (a, b) -> a));
        List<LeaveRequest> requests = leaveRequestRepository.findCalendarRequests(
                companyId,
                new ArrayList<>(empNames.keySet()),
                List.of(LeaveRequestStatus.APPROVED, LeaveRequestStatus.PENDING_APPROVAL),
                today,
                today
        );
        if (requests.isEmpty()) {
            return result("Hôm nay (" + today + ") không có nhân sự nào nghỉ phép.",
                    Map.of("Tổng số nhân sự nghỉ hôm nay", 0));
        }
        Map<String, Object> values = new LinkedHashMap<>();
        Map<String, Long> byType = new LinkedHashMap<>();
        for (LeaveRequest req : requests) {
            String empName = empNames.getOrDefault(req.getEmployeeId(), "Nhân viên");
            String typeName = req.getLeaveType() != null ? req.getLeaveType().getName() : "Nghỉ phép";
            values.put(empName, typeName + " (" + req.getStatus().name() + ")");
            byType.merge(typeName, 1L, Long::sum);
        }
        List<Map<String, Object>> chartItems = byType.entrySet().stream()
                .map(e -> chartItem(e.getKey(), e.getValue()))
                .toList();
        return result("Danh sách nhân sự nghỉ phép hôm nay (" + today + ")", values,
                "Nhân sự nghỉ hôm nay theo loại phép", "donut", chartItems);
    }

    private Map<String, Object> headcountByDepartment(UUID companyId) {
        List<Employee> employees = employeeRepository.findAllByCompanyId(companyId);
        List<Department> departments = departmentRepository.findAllByCompanyId(companyId);
        Map<String, Long> counts = new LinkedHashMap<>();
        for (Department dept : departments) {
            counts.put(dept.getName(), 0L);
        }
        for (Employee emp : employees) {
            Department dept = emp.getCurrentDepartment();
            String deptName = dept != null ? dept.getName() : "Chưa phân bổ";
            counts.merge(deptName, 1L, Long::sum);
        }
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Tổng quân số công ty", employees.size() + " nhân sự");
        counts.forEach((dept, count) -> values.put(dept, count + " nhân sự"));

        List<Map<String, Object>> chartItems = counts.entrySet().stream()
                .map(e -> chartItem(e.getKey(), e.getValue()))
                .toList();
        return result("Cơ cấu quân số theo phòng ban", values,
                "Phân bổ nhân sự theo phòng ban", "donut", chartItems);
    }

    private Map<String, Object> recruitmentPipeline(UUID companyId) {
        List<JobOpening> openings = jobOpeningRepository.findByCompanyIdAndStatus(companyId, JobOpeningStatus.OPEN);
        Map<String, Long> stageCounts = new LinkedHashMap<>();
        long totalApps = 0;
        for (JobOpening opening : openings) {
            List<Application> apps = applicationRepository.findByJobOpening_Id(opening.getId());
            totalApps += apps.size();
            for (Application app : apps) {
                stageCounts.merge(app.getCurrentStage().name(), 1L, Long::sum);
            }
        }
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Vị trí đang mở tuyển", openings.size() + " vị trí");
        values.put("Tổng số hồ sơ ứng tuyển", totalApps + " ứng viên");
        stageCounts.forEach((stage, count) -> values.put("Giai đoạn " + stage, count + " ứng viên"));

        List<Map<String, Object>> chartItems = stageCounts.entrySet().stream()
                .map(e -> chartItem(e.getKey(), e.getValue()))
                .toList();
        return result("Tiến độ phễu tuyển dụng hiện tại", values,
                "Ứng viên theo giai đoạn tuyển dụng", "bar", chartItems);
    }

    private Map<String, Object> contractExpiringSummary(UUID companyId) {
        List<Contract> allContracts = contractRepository
                .findByCompanyAndFilter(companyId, null, null, null, null, null, Pageable.unpaged())
                .getContent();
        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        List<Contract> expiringSoon = contractRepository.findExpiringContracts(companyId, today, today.plusDays(60));

        Map<String, Long> byStatus = allContracts.stream()
                .collect(Collectors.groupingBy(c -> c.getStatus().name(), LinkedHashMap::new, Collectors.counting()));

        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Tổng số hợp đồng", allContracts.size() + " hợp đồng");
        values.put("Sắp hết hạn trong 60 ngày", expiringSoon.size() + " hợp đồng");
        byStatus.forEach((status, count) -> values.put("Trạng thái " + status, count + " hợp đồng"));

        List<Map<String, Object>> chartItems = new ArrayList<>();
        byStatus.forEach((status, count) -> chartItems.add(chartItem(status, count)));
        chartItems.add(chartItem("Sắp hết hạn (60 ngày)", expiringSoon.size()));

        return result("Thống kê tình trạng hợp đồng toàn công ty", values,
                "Phân bổ hợp đồng theo trạng thái", "donut", chartItems);
    }

    private Map<String, Object> companyHolidays(int year) {
        Map<String, Object> values = new LinkedHashMap<>();
        values.put("Tết Dương lịch", "01/01/" + year + " (1 ngày)");
        values.put("Tết Nguyên đán", "Theo lịch Âm & thông báo Chính phủ (tối thiểu 5 ngày)");
        values.put("Giỗ Tổ Hùng Vương", "Mùng 10 tháng 3 Âm lịch (1 ngày)");
        values.put("Ngày Giải phóng miền Nam", "30/04/" + year + " (1 ngày)");
        values.put("Ngày Quốc tế Lao động", "01/05/" + year + " (1 ngày)");
        values.put("Ngày Quốc khánh", "02/09/" + year + " và 1 ngày liền kề (2 ngày)");
        return result("Lịch nghỉ lễ chính thức năm " + year, values);
    }

    private static String amount(BigDecimal value) {
        return value == null ? "chưa có dữ liệu" : value.stripTrailingZeros().toPlainString();
    }

    private static Map<String, Object> chartItem(String label, double value) {
        return Map.of("label", label, "value", value);
    }

    private static Map<String, Object> result(String heading, Map<String, Object> values) {
        return Map.of("heading", heading, "values", values);
    }

    private static Map<String, Object> result(
            String heading,
            Map<String, Object> values,
            String chartTitle,
            String chartType,
            List<Map<String, Object>> chartItems
    ) {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("heading", heading);
        payload.put("values", values);
        if (chartItems != null && !chartItems.isEmpty()) {
            payload.put("chartTitle", chartTitle);
            payload.put("chartType", chartType);
            payload.put("chartItems", chartItems);
        }
        return payload;
    }
}

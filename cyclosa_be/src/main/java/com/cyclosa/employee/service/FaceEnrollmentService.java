package com.cyclosa.employee.service;

import com.cyclosa.auth.entity.User;
import com.cyclosa.auth.service.UserService;
import com.cyclosa.attendance.service.AttendanceBiometricService;
import com.cyclosa.common.exception.AppException;
import com.cyclosa.employee.dto.request.EnrollFaceRequest;
import com.cyclosa.employee.dto.response.FaceEnrollmentResponse;
import com.cyclosa.employee.entity.Employee;
import com.cyclosa.employee.entity.FaceEnrollment;
import com.cyclosa.employee.exception.EmployeeErrorCode;
import com.cyclosa.employee.mapper.EmployeeMapper;
import com.cyclosa.employee.repository.EmployeeRepository;
import com.cyclosa.employee.repository.FaceEnrollmentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FaceEnrollmentService {

    private final EmployeeRepository employeeRepository;
    private final FaceEnrollmentRepository faceEnrollmentRepository;
    private final UserService userService;
    private final EmployeeMapper employeeMapper;
    private final AttendanceBiometricService attendanceBiometricService;

    public Optional<List<Double>> getActiveEmbedding(UUID employeeId) {
        return faceEnrollmentRepository.findByEmployeeIdAndRevokedAtIsNull(employeeId)
                .map(FaceEnrollment::getEmbedding).filter(embedding -> !embedding.isEmpty());
    }

    public FaceEnrollmentResponse getFaceEnrollment(UUID employeeId) {
        if (!employeeRepository.existsById(employeeId)) {
            throw new AppException(EmployeeErrorCode.EMPLOYEE_NOT_FOUND);
        }
        FaceEnrollment enrollment = faceEnrollmentRepository.findByEmployeeIdAndRevokedAtIsNull(employeeId)
                .orElseThrow(() -> new AppException(EmployeeErrorCode.FACE_ENROLLMENT_NOT_FOUND));
        return employeeMapper.toFaceEnrollmentResponse(enrollment);
    }

    @Transactional
    public FaceEnrollmentResponse enrollFace(UUID employeeId, EnrollFaceRequest request) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new AppException(EmployeeErrorCode.EMPLOYEE_NOT_FOUND));

        if (!Boolean.TRUE.equals(request.getConsentGiven())) {
            throw new AppException(EmployeeErrorCode.FACE_CONSENT_REQUIRED);
        }

        var sample = attendanceBiometricService.extractEnrollmentSample(employeeId, request.getImageBase64())
                .orElseThrow(() -> new AppException(EmployeeErrorCode.FACE_QUALITY_TOO_LOW));
        if (sample.qualityScore() < 70.0) {
            throw new AppException(EmployeeErrorCode.FACE_QUALITY_TOO_LOW);
        }

        LocalDateTime now = LocalDateTime.now();
        FaceEnrollment enrollment = faceEnrollmentRepository.findByEmployeeId(employeeId)
                .orElseGet(() -> FaceEnrollment.builder().employee(employee).build());
        enrollment.setTemplateRef(UUID.randomUUID().toString());
        enrollment.setEmbedding(sample.embedding());
        enrollment.setQualityScore(BigDecimal.valueOf(sample.qualityScore()));
        enrollment.setLivenessVerified(false);
        enrollment.setConsentGivenAt(now);
        enrollment.setEnrolledAt(now);
        enrollment.setRevokedAt(null);
        enrollment.setRevokeReason(null);

        FaceEnrollment saved = faceEnrollmentRepository.save(enrollment);
        return employeeMapper.toFaceEnrollmentResponse(saved);
    }

    @Transactional
    public void revokeFaceEnrollment(UUID enrollmentId, String reason) {
        FaceEnrollment enrollment = faceEnrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new AppException(EmployeeErrorCode.FACE_ENROLLMENT_NOT_FOUND));

        enrollment.setRevokedAt(LocalDateTime.now());
        enrollment.setEmbedding(null);
        enrollment.setRevokeReason(reason != null ? reason : "Thu hồi theo yêu cầu quản trị viên");
        faceEnrollmentRepository.save(enrollment);
    }

    public FaceEnrollmentResponse getMyFaceEnrollment() {
        Employee currentEmployee = getCurrentAuthenticatedEmployee();
        return getFaceEnrollment(currentEmployee.getId());
    }

    @Transactional
    public FaceEnrollmentResponse enrollMyFace(EnrollFaceRequest request) {
        Employee currentEmployee = getCurrentAuthenticatedEmployee();
        return enrollFace(currentEmployee.getId(), request);
    }

    @Transactional
    public void revokeMyFaceEnrollment() {
        Employee currentEmployee = getCurrentAuthenticatedEmployee();
        FaceEnrollment enrollment = faceEnrollmentRepository.findByEmployeeIdAndRevokedAtIsNull(currentEmployee.getId())
                .orElseThrow(() -> new AppException(EmployeeErrorCode.FACE_ENROLLMENT_NOT_FOUND));

        enrollment.setRevokedAt(LocalDateTime.now());
        enrollment.setEmbedding(null);
        enrollment.setRevokeReason("EMPLOYEE_REQUEST");
        faceEnrollmentRepository.save(enrollment);
    }

    private Employee getCurrentAuthenticatedEmployee() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new AppException(EmployeeErrorCode.EMPLOYEE_NOT_FOUND);
        }
        String principal = auth.getName();
        User user = userService.findUserEntityByUsernameOrEmail(principal)
                .orElseThrow(() -> new AppException(EmployeeErrorCode.EMPLOYEE_NOT_FOUND));

        return employeeRepository.findByUserId(user.getId())
                .orElseThrow(() -> new AppException(EmployeeErrorCode.EMPLOYEE_NOT_FOUND));
    }
}


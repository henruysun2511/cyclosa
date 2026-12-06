from typing import Any

from app.modules.assistant.schemas import UserContext


class FunctionRegistry:
    @staticmethod
    def execute(
        function_name: str,
        user_context: UserContext,
        query: str,
        live_context: dict[str, Any] | None = None,
    ) -> tuple[bool, str, dict[str, Any] | None]:
        roles = {role.removeprefix("ROLE_").upper() for role in user_context.roles}
        hr_roles = {"SUPER_ADMIN", "ADMIN", "HR_ADMIN", "HR_MANAGER", "HR_SPECIALIST"}
        if function_name in {"get_team_leave_status", "get_headcount_by_department"}:
            if not roles.intersection(hr_roles | {"DEPARTMENT_HEAD", "MANAGER"}):
                return False, "Bạn không có quyền tra cứu dữ liệu của phòng ban.", None
        if function_name == "get_recruitment_pipeline_status":
            if not roles.intersection(hr_roles | {"RECRUITER"}):
                return False, "Bạn không có quyền tra cứu dữ liệu tuyển dụng.", None
        if function_name == "get_contract_expiring_summary":
            if not roles.intersection(hr_roles):
                return False, "Bạn không có quyền tra cứu thống kê hợp đồng toàn công ty.", None

        result = (live_context or {}).get(function_name)
        if not isinstance(result, dict):
            return False, "Mình chưa có dữ liệu từ hệ thống để trả lời câu hỏi này.", None

        heading = result.get("heading")
        values = result.get("values")
        if not isinstance(heading, str) or not isinstance(values, dict):
            return False, "Mình chưa có dữ liệu từ hệ thống để trả lời câu hỏi này.", None

        lines = [heading]
        lines.extend(f"- **{label}** — {value}" for label, value in values.items())
        return True, "\n".join(lines), result

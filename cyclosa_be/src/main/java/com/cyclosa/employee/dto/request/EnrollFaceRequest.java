package com.cyclosa.employee.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EnrollFaceRequest {

    @NotBlank(message = "Vui lòng gửi ảnh đăng ký khuôn mặt")
    private String imageBase64;

    @NotNull(message = "Bắt buộc phải có sự đồng thuận xử lý dữ liệu sinh trắc")
    private Boolean consentGiven;
}


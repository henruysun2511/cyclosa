package com.cyclosa.attendance.service;

import com.cyclosa.attendance.client.AttendanceAiClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AttendanceBiometricService {
    private final AttendanceAiClient aiClient;

    public record EnrollmentSample(List<Double> embedding, double qualityScore) {}

    public Optional<EnrollmentSample> extractEnrollmentSample(UUID employeeId, String imageBase64) {
        return aiClient.enrollFace(AttendanceAiClient.FaceEnrollAiRequest.builder()
                        .employee_id(employeeId.toString())
                        .image_base64(imageBase64)
                        .build())
                .filter(result -> result.getQuality_score() != null && result.getEmbedding() != null
                        && !result.getEmbedding().isEmpty() && result.getDimension() != null
                        && result.getEmbedding().size() == result.getDimension())
                .map(result -> new EnrollmentSample(result.getEmbedding(), result.getQuality_score()));
    }
}

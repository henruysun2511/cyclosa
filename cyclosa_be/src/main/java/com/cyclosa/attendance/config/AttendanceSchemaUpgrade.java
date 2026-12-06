package com.cyclosa.attendance.config;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Component
@RequiredArgsConstructor
public class AttendanceSchemaUpgrade implements ApplicationRunner {
    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(ApplicationArguments args) throws IOException {
        var migration = new ClassPathResource("db/migration_attendance_verification_results.sql");
        try (var input = migration.getInputStream()) {
            jdbcTemplate.execute(new String(input.readAllBytes(), StandardCharsets.UTF_8));
        }
    }
}

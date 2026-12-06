package com.cyclosa.recruitment.entity;

import com.cyclosa.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidates", indexes = {
        @Index(name = "idx_candidates_email", columnList = "email"),
        @Index(name = "idx_candidates_phone", columnList = "phone")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@SQLDelete(sql = "UPDATE candidates SET deleted_at = NOW() WHERE id = ?")
@SQLRestriction("deleted_at IS NULL")
public class Candidate extends BaseEntity {

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(name = "email", nullable = false, length = 100)
    private String email;

    @Column(name = "phone", nullable = false, length = 20)
    private String phone;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(name = "gender", length = 10)
    private String gender;

    @Column(name = "address", length = 255)
    private String address;

    @Column(name = "resume_url", length = 500)
    private String resumeUrl;

    @Column(name = "parsed_profile", columnDefinition = "TEXT")
    private String parsedProfile;

    @Column(name = "years_of_experience")
    private Double yearsOfExperience;

    @Column(name = "education", columnDefinition = "TEXT")
    private String education;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "highlight_projects")
    private List<String> highlightProjects;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "certifications")
    private List<String> certifications;

    @Column(name = "parsed_summary", columnDefinition = "TEXT")
    private String parsedSummary;

    @Column(name = "ai_screening_consent", nullable = false)
    @Builder.Default
    private Boolean aiScreeningConsent = false;

    @OneToMany(mappedBy = "candidate", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<CandidateWorkExperience> workExperiences = new ArrayList<>();

    @OneToMany(mappedBy = "candidate", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<CandidateEducation> educations = new ArrayList<>();

    @OneToMany(mappedBy = "candidate", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<CandidateSkill> skills = new ArrayList<>();
}

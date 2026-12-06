DO $$
BEGIN
    PERFORM pg_advisory_xact_lock(hashtext('cyclosa.attendance.verification-results'));
    IF EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conrelid = to_regclass('attendance_logs')
          AND conname = 'attendance_logs_verification_result_check'
          AND pg_get_constraintdef(oid) NOT LIKE '%SUSPICIOUS_LOCATION%'
    ) THEN
        ALTER TABLE attendance_logs DROP CONSTRAINT attendance_logs_verification_result_check;
        ALTER TABLE attendance_logs ADD CONSTRAINT attendance_logs_verification_result_check
            CHECK (verification_result IN ('SUCCESS', 'OUT_OF_RANGE', 'SUSPICIOUS_LOCATION',
                'AI_UNAVAILABLE', 'FACE_MISMATCH', 'LIVENESS_FAILED', 'NO_ENROLLMENT',
                'LOW_IMAGE_QUALITY', 'DUPLICATE_OR_SEQUENCE_ERROR'));
    END IF;
END $$;

package com.cyclosa.auth.service;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.time.Duration;

@Slf4j
@Service
@RequiredArgsConstructor
public class MailService {

    private final JavaMailSender mailSender;

    @Value("${app.frontend.activation-url:http://localhost:3001/activate}")
    private String activationBaseUrl;

    @Value("${spring.mail.username:no-reply@cyclosa.com}")
    private String fromEmail;

    /**
     * Gửi liên kết kích hoạt tài khoản có thời hạn 48 giờ cho nhân viên mới (HTML chuẩn UI CYCLOSA HRM)
     */
    @Async
    public void sendActivationEmail(String toEmail, String activationToken, Duration ttl) {
        String activationUrl = activationBaseUrl + "?token=" + activationToken;
        long hours = ttl.toHours();

        log.info("Chuẩn bị gửi email kích hoạt tài khoản tới {} (Token TTL: {} giờ, Link: {})",
                toEmail, hours, activationUrl);

        String bodyHtml = """
                <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#374151;">Xin chào,</p>
                <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
                  Tài khoản của bạn trên hệ thống <strong>CYCLOSA HRM</strong> đã được khởi tạo. Vui lòng nhấn vào nút bên dưới để thiết lập mật khẩu lần đầu và kích hoạt tài khoản:
                </p>
                <div style="text-align:center;margin:26px 0;">
                  <a href="%s" style="display:inline-block;background-color:#DC2626;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:600;padding:12px 28px;border-radius:8px;box-shadow:0 4px 10px rgba(220,38,38,0.25);">
                    Kích hoạt tài khoản ngay
                  </a>
                </div>
                <div style="background-color:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:12px 14px;margin-bottom:18px;">
                  <p style="margin:0;font-size:12px;color:#991B1B;line-height:1.5;">
                    ⏱️ Liên kết có hiệu lực trong vòng <strong>%d giờ</strong> kể từ khi nhận thư. Nếu nút không hoạt động, hãy sao chép đường dẫn sau vào trình duyệt:
                  </p>
                  <p style="margin:6px 0 0;font-size:11px;word-break:break-all;color:#DC2626;">%s</p>
                </div>
                <p style="margin:0;font-size:12px;line-height:1.5;color:#6B7280;">
                  Nếu bạn không phải là người nhận mong muốn, vui lòng bỏ qua thư này.
                </p>
                """.formatted(activationUrl, hours, activationUrl);

        sendHtmlEmail(
                toEmail,
                "[CYCLOSA HRM] Kích hoạt tài khoản nhân viên mới",
                buildEmailLayout("KÍCH HOẠT TÀI KHOẢN", "Chào mừng thành viên mới", bodyHtml)
        );
    }

    /**
     * Gửi mã xác thực OTP khôi phục mật khẩu qua email (thời hạn 15 phút, HTML chuẩn UI CYCLOSA HRM)
     */
    @Async
    public void sendPasswordResetOtpEmail(String toEmail, String otp, Duration ttl) {
        long minutes = ttl.toMinutes();

        log.info("Chuẩn bị gửi email OTP khôi phục mật khẩu tới {} (OTP: {}, TTL: {} phút)",
                toEmail, otp, minutes);

        String bodyHtml = """
                <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#374151;">Xin chào,</p>
                <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
                  Hệ thống <strong>CYCLOSA HRM</strong> vừa nhận được yêu cầu khôi phục mật khẩu cho tài khoản <strong>%s</strong>. Vui lòng sử dụng mã xác thực OTP bên dưới để tiếp tục:
                </p>
                <div style="background-color:#F8F9FA;border:1.5px dashed #DC2626;border-radius:12px;padding:22px 16px;text-align:center;margin:22px 0;">
                  <div style="font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:#6B7280;margin-bottom:8px;">
                    MÃ XÁC THỰC OTP
                  </div>
                  <div style="font-size:34px;font-weight:700;letter-spacing:8px;color:#DC2626;font-family:'Courier New',Courier,monospace;">
                    %s
                  </div>
                </div>
                <div style="background-color:#FEF2F2;border:1px solid #FECACA;border-radius:8px;padding:12px 14px;margin-bottom:18px;">
                  <p style="margin:0;font-size:12px;color:#991B1B;line-height:1.5;">
                    🔒 Mã OTP có hiệu lực trong vòng <strong>%d phút</strong>. Tuyệt đối không chia sẻ mã này cho bất kỳ ai, kể cả nhân viên hỗ trợ.
                  </p>
                </div>
                <p style="margin:0;font-size:12px;line-height:1.5;color:#6B7280;">
                  Nếu bạn không thực hiện yêu cầu khôi phục mật khẩu, vui lòng bỏ qua email này hoặc liên hệ ngay với Quản trị viên hệ thống.
                </p>
                """.formatted(toEmail, otp, minutes);

        sendHtmlEmail(
                toEmail,
                "[CYCLOSA HRM] Mã OTP xác thực khôi phục mật khẩu",
                buildEmailLayout("BẢO MẬT TÀI KHOẢN", "Xác thực khôi phục mật khẩu", bodyHtml)
        );
    }

    private void sendHtmlEmail(String toEmail, String subject, String htmlContent) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    mimeMessage,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name()
            );
            helper.setFrom(fromEmail, "CYCLOSA HRM");
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);

            mailSender.send(mimeMessage);
            log.info("Đã gửi email HTML thành công tới {} (Subject: {})", toEmail, subject);
        } catch (Exception e) {
            log.warn("Không thể gửi email tới {} (Lưu ý: trong môi trường dev nếu chưa cấu hình SMTP, kiểm tra log để lấy token/OTP): {}",
                    toEmail, e.getMessage());
        }
    }

    private String buildEmailLayout(String badgeText, String title, String bodyHtml) {
        return """
                <!DOCTYPE html>
                <html lang="vi">
                <head>
                  <meta charset="UTF-8" />
                  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                </head>
                <body style="margin:0;padding:0;background-color:#F3F4F6;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
                  <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="background-color:#F3F4F6;padding:32px 16px;">
                    <tr>
                      <td align="center">
                        <table role="presentation" width="100%%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E7EB;box-shadow:0 10px 25px rgba(17,24,39,0.06);">
                          <!-- Header thương hiệu CYCLOSA (#DC2626) -->
                          <tr>
                            <td style="background-color:#DC2626;padding:28px 32px;color:#FFFFFF;">
                              <table role="presentation" width="100%%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td>
                                    <span style="display:inline-block;background-color:#FFFFFF;color:#DC2626;font-weight:800;font-size:15px;padding:6px 11px;border-radius:10px;letter-spacing:-0.3px;">
                                      CYCLOSA
                                    </span>
                                    <span style="font-size:13px;font-weight:600;color:#FECACA;margin-left:8px;">HRM</span>
                                  </td>
                                  <td align="right">
                                    <span style="display:inline-block;background-color:rgba(255,255,255,0.16);color:#FFFFFF;font-size:10px;font-weight:600;letter-spacing:0.6px;padding:4px 10px;border-radius:999px;">
                                      %s
                                    </span>
                                  </td>
                                </tr>
                              </table>
                              <h1 style="margin:18px 0 0;font-size:21px;font-weight:700;line-height:1.3;color:#FFFFFF;">
                                %s
                              </h1>
                            </td>
                          </tr>

                          <!-- Nội dung chính -->
                          <tr>
                            <td style="padding:28px 32px;">
                              %s
                            </td>
                          </tr>

                          <!-- Footer -->
                          <tr>
                            <td style="background-color:#F8F9FA;border-top:1px solid #E5E7EB;padding:18px 32px;">
                              <table role="presentation" width="100%%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td style="font-size:11px;color:#6B7280;">© 2026 CYCLOSA HRM</td>
                                  <td align="right" style="font-size:11px;color:#6B7280;">Enterprise HR &amp; Workplace Platform</td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
                </html>
                """.formatted(badgeText, title, bodyHtml);
    }
}

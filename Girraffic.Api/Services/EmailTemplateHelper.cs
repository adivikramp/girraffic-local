namespace Girraffic.Api.Services;

public static class EmailTemplateHelper
{
    public static string BuildMagicLinkEmail(string magicLinkUrl)
    {
        return $"""
               <!DOCTYPE html>
               <html>
               <head>
                   <meta charset="utf-8" />
                   <title>Your Girraffic login link</title>
               </head>
               <body style="background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 40px; color: #333333; line-height: 1.6;">
                   <div style="max-width: 600px; margin: 0 auto;">
                       <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #111111;">Girraffic</h1>
                       <p style="font-size: 16px; margin-bottom: 24px; color: #333333;">Click the button below to log in. This link expires in 15 minutes.</p>
                       <div style="margin-bottom: 24px;">
                           <a href="{magicLinkUrl}" style="background-color: #000000; color: #ffffff; display: inline-block; padding: 12px 24px; font-size: 16px; font-weight: 500; text-decoration: none; border-radius: 6px;">Log in to Girraffic</a>
                       </div>
                       <hr style="border: none; border-top: 1px solid #eaeaea; margin: 24px 0;" />
                       <p style="font-size: 14px; color: #666666; word-break: break-all;">Or copy this link: <a href="{magicLinkUrl}" style="color: #0066cc; text-decoration: underline;">{magicLinkUrl}</a></p>
                   </div>
               </body>
               </html>
               """;
    }

    public static string BuildPasswordResetEmail(string resetUrl)
    {
        return $"""
               <!DOCTYPE html>
               <html>
               <head>
                   <meta charset="utf-8" />
                   <title>Reset your Girraffic password</title>
               </head>
               <body style="background-color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 0; padding: 40px; color: #333333; line-height: 1.6;">
                   <div style="max-width: 600px; margin: 0 auto;">
                       <h1 style="font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #111111;">Girraffic</h1>
                       <p style="font-size: 16px; margin-bottom: 8px; color: #333333;">We received a request to reset your password.</p>
                       <p style="font-size: 16px; margin-bottom: 24px; color: #333333;">Click the button below to choose a new password. This link expires in 15 minutes.</p>
                       <div style="margin-bottom: 24px;">
                           <a href="{resetUrl}" style="background-color: #000000; color: #ffffff; display: inline-block; padding: 12px 24px; font-size: 16px; font-weight: 500; text-decoration: none; border-radius: 6px;">Reset your password</a>
                       </div>
                       <hr style="border: none; border-top: 1px solid #eaeaea; margin: 24px 0;" />
                       <p style="font-size: 14px; color: #666666; word-break: break-all;">Or copy this link: <a href="{resetUrl}" style="color: #0066cc; text-decoration: underline;">{resetUrl}</a></p>
                       <p style="font-size: 14px; color: #999999; margin-top: 16px;">If you didn't request a password reset, you can safely ignore this email.</p>
                   </div>
               </body>
               </html>
               """;
    }
}

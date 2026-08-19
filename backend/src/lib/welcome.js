  
const generatewelcome=async(name,url)=>{
const html = `
  <div style="margin:0;padding:0;background:#0f172a;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <div style="max-width:620px;margin:40px auto;padding:20px;">
      
      <div style="background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.35);">

        <!-- Header -->
        <div style="padding:45px 30px;text-align:center;background:linear-gradient(135deg,#6366f1,#8b5cf6,#ec4899);">
          <div style="width:70px;height:70px;margin:0 auto 18px;background:rgba(255,255,255,0.18);border-radius:20px;line-height:70px;font-size:34px;">
            💬
          </div>

          <h1 style="margin:0;font-size:36px;color:#ffffff;">
            Chatify
          </h1>

          <p style="margin:10px 0 0;font-size:15px;color:#f5f3ff;">
            Connect. Chat. Stay close.
          </p>
        </div>

        <!-- Body -->
        <div style="padding:45px 40px;text-align:center;">
          
          <p style="margin:0 0 10px;color:#6366f1;font-size:14px;font-weight:bold;text-transform:uppercase;letter-spacing:2px;">
            Welcome Aboard 🎉
          </p>

          <h2 style="margin:0 0 18px;font-size:30px;color:#111827;">
            Hello, ${name}! 👋
          </h2>

          <p style="margin:0 auto 30px;max-width:470px;color:#475569;font-size:16px;line-height:1.7;">
            Your Chatify account is ready!
            Start meaningful conversations, connect with friends,
            and enjoy a simple and beautiful messaging experience.
          </p>

          <!-- Button -->
          <a
            href="${url}/login"
            style="display:inline-block;padding:16px 38px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#ffffff;text-decoration:none;border-radius:12px;font-size:16px;font-weight:bold;"
          >
            Start Chatting &nbsp;→
          </a>

          <!-- Features -->
          <div style="margin-top:40px;text-align:left;">

            <div style="padding:18px;background:#f8fafc;border-radius:14px;margin-bottom:12px;border:1px solid #e2e8f0;">
              <span style="font-size:22px;">⚡</span>
              <span style="margin-left:10px;color:#111827;font-size:15px;font-weight:bold;">
                Fast & Simple
              </span>
              <p style="margin:7px 0 0 35px;color:#64748b;font-size:13px;">
                Enjoy smooth and instant conversations.
              </p>
            </div>

            <div style="padding:18px;background:#f8fafc;border-radius:14px;margin-bottom:12px;border:1px solid #e2e8f0;">
              <span style="font-size:22px;">🔒</span>
              <span style="margin-left:10px;color:#111827;font-size:15px;font-weight:bold;">
                Private Conversations
              </span>
              <p style="margin:7px 0 0 35px;color:#64748b;font-size:13px;">
                Your conversations are safe and secure.
              </p>
            </div>

            <div style="padding:18px;background:#f8fafc;border-radius:14px;border:1px solid #e2e8f0;">
              <span style="font-size:22px;">💜</span>
              <span style="margin-left:10px;color:#111827;font-size:15px;font-weight:bold;">
                Stay Connected
              </span>
              <p style="margin:7px 0 0 35px;color:#64748b;font-size:13px;">
                Keep your conversations going anywhere.
              </p>
            </div>

          </div>
        </div>

        <!-- Footer -->
        <div style="padding:25px;text-align:center;background:#0b1120;">
          <p style="margin:0 0 8px;color:#ffffff;font-size:14px;">
            Thanks for joining Chatify ❤️
          </p>

          <p style="margin:0;color:#64748b;font-size:11px;">
            © 2026 Chatify. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  </div>
`;
return html
}
export default generatewelcome
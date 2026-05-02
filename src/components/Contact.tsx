'use client';
import { useState } from 'react';

const contacts = [
  {
    href: 'mailto:yogesh@example.com',
    iconBg: 'rgba(0,198,255,0.1)',
    iconBorder: 'rgba(0,198,255,0.2)',
    icon: 'fa-solid fa-envelope',
    iconColor: 'var(--blue)',
    label: 'Email',
    value: 'yogesh.kumar@example.com',
  },
  {
    href: 'tel:+91XXXXXXXXXX',
    iconBg: 'rgba(15,255,193,0.08)',
    iconBorder: 'rgba(15,255,193,0.2)',
    icon: 'fa-solid fa-phone',
    iconColor: 'var(--cyan)',
    label: 'Phone',
    value: '+91 XXXXX XXXXX',
  },
  {
    href: '#',
    iconBg: 'rgba(0,198,255,0.1)',
    iconBorder: 'rgba(0,198,255,0.2)',
    icon: 'fab fa-linkedin-in',
    iconColor: 'var(--blue)',
    label: 'LinkedIn',
    value: 'linkedin.com/in/yogesh-kumar',
  },
  {
    href: '#',
    iconBg: 'rgba(15,255,193,0.08)',
    iconBorder: 'rgba(15,255,193,0.2)',
    icon: 'fab fa-github',
    iconColor: 'var(--cyan)',
    label: 'GitHub',
    value: 'github.com/yogesh-kumar',
  },
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    
    // Extract values to create a custom template
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const subject = (form.elements.namedItem('subject') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    // Create a formatted email body
    const formattedMessage = `
Hello Yogesh,

You have a new message from your portfolio website!

-------------------------------------------
CONTACT DETAILS:
-------------------------------------------
Name:    ${name}
Email:   ${email}
Subject: ${subject}

-------------------------------------------
MESSAGE:
-------------------------------------------
${message}
    `;

    const formData = new FormData();
    
    // Web3Forms configuration
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '');
    formData.append('from_name', 'Portfolio Contact Form'); // Sender name in email client
    formData.append('subject', `New Inquiry: ${subject}`); // Email subject line
    
    // We only send the formatted message and the reply-to email
    formData.append('email', email); // Web3Forms automatically uses this for the "Reply-To" header
    formData.append('message', formattedMessage);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        console.error("Web3Forms Error:", data);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-28" style={{ background: 'rgba(11,22,40,0.5)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="reveal mb-10 sm:mb-16">
          <p className="font-mono text-sm tracking-widest mb-2" style={{ color: 'var(--blue)' }}>
            // 06. CONTACT
          </p>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-white">Get In Touch</h2>
          <div className="mt-3 w-16 h-0.5" style={{ background: 'linear-gradient(90deg,var(--blue),var(--cyan))' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">

          {/* Left: Contact Info */}
          <div className="reveal space-y-5 sm:space-y-6">
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--muted)' }}>
              I&apos;m currently open to new opportunities — full-time roles, freelance projects, or technical
              consultations. Feel free to reach out and I&apos;ll get back to you as soon as possible.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {contacts.map(({ href, iconBg, iconBorder, icon, iconColor, label, value }) => (
                <a
                  key={label}
                  href={href}
                  className="card p-3 sm:p-4 flex items-center gap-3 sm:gap-4 glow-box-hover block"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: iconBg, border: `1px solid ${iconBorder}` }}
                  >
                    <i className={`${icon}`} style={{ color: iconColor }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[0.65rem] sm:text-xs" style={{ color: 'var(--muted)' }}>{label}</p>
                    <p className="text-white text-xs sm:text-sm truncate">{value}</p>
                  </div>
                  <i
                    className="fa-solid fa-arrow-right text-xs flex-shrink-0"
                    style={{ color: 'var(--blue)' }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal">
            <form onSubmit={handleSubmit} className="card p-4 sm:p-7 space-y-4 sm:space-y-5">
              <h3 className="font-mono font-bold text-white mb-3 sm:mb-4 text-sm sm:text-base">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="name" className="font-mono text-[0.65rem] sm:text-xs mb-1.5 sm:mb-2 block" style={{ color: 'var(--muted)' }}>
                    // Name
                  </label>
                  <input type="text" id="name" name="name" placeholder="Your Name" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="email" className="font-mono text-[0.65rem] sm:text-xs mb-1.5 sm:mb-2 block" style={{ color: 'var(--muted)' }}>
                    // Email
                  </label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required className="form-input" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="font-mono text-[0.65rem] sm:text-xs mb-1.5 sm:mb-2 block" style={{ color: 'var(--muted)' }}>
                  // Subject
                </label>
                <input type="text" id="subject" name="subject" placeholder="Project Inquiry / Opportunity" required className="form-input" />
              </div>

              <div>
                <label htmlFor="message" className="font-mono text-[0.65rem] sm:text-xs mb-1.5 sm:mb-2 block" style={{ color: 'var(--muted)' }}>
                  // Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  rows={4}
                  required
                  className="form-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary w-full justify-center gap-2"
                style={{ opacity: status === 'submitting' ? 0.7 : 1 }}
              >
                {status === 'submitting' ? (
                  <i className="fa-solid fa-circle-notch fa-spin" />
                ) : (
                  <i className="fa-solid fa-paper-plane" />
                )}
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div
                  className="text-center py-3 rounded"
                  style={{
                    background: 'rgba(15,255,193,0.1)',
                    border: '1px solid rgba(15,255,193,0.3)',
                  }}
                >
                  <p className="font-mono text-xs sm:text-sm" style={{ color: 'var(--cyan)' }}>
                    <i className="fa-solid fa-check-circle mr-2" />
                    Message sent successfully!
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div
                  className="text-center py-3 rounded"
                  style={{
                    background: 'rgba(255,107,107,0.1)',
                    border: '1px solid rgba(255,107,107,0.3)',
                  }}
                >
                  <p className="font-mono text-xs sm:text-sm" style={{ color: '#FF6B6B' }}>
                    <i className="fa-solid fa-circle-exclamation mr-2" />
                    Failed to send message. Please try again.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

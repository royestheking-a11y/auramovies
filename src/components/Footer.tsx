import { Instagram, Youtube, Twitter, Mail } from "lucide-react";

interface FooterProps {
  onOpenAdmin?: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer 
      className="border-t mt-20"
      style={{ 
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-divider)' 
      }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Tagline */}
          <div>
            <h2 className="text-3xl mb-3">
              <span style={{ color: 'var(--color-primary-red)' }}>AURA</span>
              <span style={{ color: 'var(--color-text-high)' }}>MOVIES</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Discover. Watch. Download.
            </p>
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="mt-4 text-sm opacity-50 hover:opacity-100 transition-opacity"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Admin Panel
              </button>
            )}
          </div>

          {/* Contact */}
          <div>
            <h3 
              className="mb-4"
              style={{ color: 'var(--color-text-high)' }}
            >
              Contact Us
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-4 w-4" style={{ color: 'var(--color-primary-red)' }} />
              <a 
                href="mailto:auramovies@gmail.com"
                style={{ color: 'var(--color-text-muted)' }}
                className="hover:text-[var(--color-primary-red)] transition-colors"
              >
                auramovies@gmail.com
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 
              className="mb-4"
              style={{ color: 'var(--color-text-high)' }}
            >
              Follow Us
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <Instagram className="h-5 w-5" style={{ color: 'var(--color-text-high)' }} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <Youtube className="h-5 w-5" style={{ color: 'var(--color-text-high)' }} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <Twitter className="h-5 w-5" style={{ color: 'var(--color-text-high)' }} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div 
          className="mt-12 pt-8 text-center border-t"
          style={{ borderColor: 'var(--color-divider)' }}
        >
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
            © 2025 AURAMOVIES — Designed by Aurangzeb
          </p>
        </div>
      </div>
    </footer>
  );
}
import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { DirectionalArrow } from './DirectionalArrow';

interface InquiryFormProps {
  defaultSubject?: string;
  defaultMessage?: string;
  showExtendedFields?: boolean;
  surface?: 'sand' | 'alabaster';
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function InquiryForm({
  defaultSubject = '',
  defaultMessage = '',
  showExtendedFields = false,
  surface = 'sand',
}: InquiryFormProps) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState(defaultMessage);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const labelCls =
    lang === 'en'
      ? 'block text-[10px] tracking-[0.22em] uppercase text-primary/80 mb-2'
      : 'block text-xs font-semibold text-primary/85 mb-2';

  const inputCls =
    'w-full bg-transparent border-b border-input py-3 text-sm text-primary placeholder:text-primary/45 focus:border-primary focus:outline-none transition-colors';

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = t.form.errors.nameRequired;
    }
    if (!email.trim()) {
      next.email = t.form.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.form.errors.emailInvalid;
    }
    if (!message.trim()) {
      next.message = t.form.errors.messageRequired;
    } else if (message.trim().length < 10) {
      next.message = t.form.errors.messageTooShort;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage(defaultMessage);
    setErrors({});
  };

  if (submitted) {
    return (
      <div
        className={`border p-8 md:p-10 ${
          surface === 'sand'
            ? 'border-primary/25 bg-background/60'
            : 'border-border bg-secondary/35'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
          <div className="space-y-3">
            <h3
              className={`text-primary ${
                lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
              }`}
            >
              {t.form.successTitle}
            </h3>
            <p className="text-sm leading-relaxed text-primary/80">{t.form.successMessage}</p>
            <button
              type="button"
              onClick={handleReset}
              className={`pt-2 inline-flex items-center gap-2 text-primary hover:text-accent transition-colors underline underline-offset-4 cursor-pointer ${
                lang === 'en'
                  ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                  : 'text-xs font-semibold'
              }`}
            >
              {t.form.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor={`inquiry-name-${surface}`} className={labelCls}>
          {t.form.nameLabel}
        </label>
        <input
          id={`inquiry-name-${surface}`}
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder={t.form.namePlaceholder}
          className={inputCls}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <p className="mt-1.5 text-xs text-red-800">{errors.name}</p>}
      </div>

      <div className={showExtendedFields ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : ''}>
        <div>
          <label htmlFor={`inquiry-email-${surface}`} className={labelCls}>
            {t.form.emailLabel}
          </label>
          <input
            id={`inquiry-email-${surface}`}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder={t.form.emailPlaceholder}
            className={`${inputCls} text-start`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-800">{errors.email}</p>}
        </div>

        {showExtendedFields && (
          <div>
            <label htmlFor={`inquiry-phone-${surface}`} className={labelCls}>
              {t.form.phoneLabel}
            </label>
            <input
              id={`inquiry-phone-${surface}`}
              name="phone"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.form.phonePlaceholder}
              className={`${inputCls} text-start`}
            />
          </div>
        )}
      </div>

      {showExtendedFields && (
        <div>
          <label htmlFor={`inquiry-subject-${surface}`} className={labelCls}>
            {t.form.subjectLabel}
          </label>
          <input
            id={`inquiry-subject-${surface}`}
            name="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={t.form.subjectPlaceholder}
            className={inputCls}
          />
        </div>
      )}

      <div>
        <label htmlFor={`inquiry-message-${surface}`} className={labelCls}>
          {t.form.messageLabel}
        </label>
        <textarea
          id={`inquiry-message-${surface}`}
          name="message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder={t.form.messagePlaceholder}
          className={`${inputCls} resize-y min-h-[104px]`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-800">{errors.message}</p>}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className={`w-full flex items-center justify-between px-7 py-5 bg-primary text-primary-foreground hover:bg-accent hover:text-primary transition-colors duration-300 disabled:opacity-60 cursor-pointer ${
            lang === 'en'
              ? 'text-[11px] tracking-[0.22em] uppercase font-medium'
              : 'text-sm font-semibold'
          }`}
        >
          <span>{submitting ? t.form.submittingButton : t.form.submitButton}</span>
          <DirectionalArrow className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

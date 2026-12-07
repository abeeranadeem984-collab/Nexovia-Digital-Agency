import { COMPANY_INFO } from '../data/agencyData';

export interface FormNotificationPayload {
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  courseName: string;
  courseDuration?: string;
  courseFee?: string;
  message?: string;
  source?: string;
}

/**
 * Sends a real email notification to the site owner (abeeranadeem984@gmail.com)
 * via FormSubmit AJAX whenever a student submits a form, ensuring delivery both
 * in Node environments without SMTP credentials and on static hosting (GitHub Pages / Vercel / Netlify).
 */
export async function sendFormSubmitEmail(payload: FormNotificationPayload): Promise<boolean> {
  try {
    const submittedAt = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Karachi',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.studentName,
        email: payload.studentEmail,
        _replyto: payload.studentEmail,
        _subject: `New Nexovia Form Submission: ${payload.courseName} - ${payload.studentName}`,
        _template: 'table',
        _captcha: 'false',
        'Student Name': payload.studentName,
        'Email Address': payload.studentEmail,
        'WhatsApp / Phone': payload.studentPhone,
        'Selected Course / Inquiry': payload.courseName,
        'Course Fee': payload.courseFee || 'N/A',
        'Duration': payload.courseDuration || 'N/A',
        'Message': payload.message || 'No additional message provided',
        'Source': payload.source || 'Nexovia Digital Website',
        'Submitted At (PKT)': submittedAt,
      }),
    });

    if (!response.ok) {
      return false;
    }

    const result = await response.json().catch(() => null);
    return Boolean(result && (result.success === true || result.success === 'true'));
  } catch (err) {
    console.error('FormSubmit email error:', err);
    return false;
  }
}

/**
 * Unified submission helper:
 * 1. Saves record to backend `/api/enrollments` (and triggers server SMTP if configured).
 * 2. If server SMTP is not configured or static deployment is active, sends email via FormSubmit AJAX.
 * 3. Stores a local backup in localStorage if backend is unreachable.
 */
export async function submitStudentForm(payload: FormNotificationPayload): Promise<{
  success: boolean;
  emailSent: boolean;
}> {
  let serverSaved = false;
  let emailSentViaServer = false;

  try {
    const response = await fetch('/api/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName: payload.studentName,
        studentEmail: payload.studentEmail,
        studentPhone: payload.studentPhone,
        message: payload.message || '',
        courseName: payload.courseName,
        courseDuration: payload.courseDuration || '1 Month',
        courseFee: payload.courseFee || 'N/A',
        source: payload.source || 'Nexovia Academy Live Registration',
      }),
    });

    const data = await response.json().catch(() => null);
    if (response.ok && data?.success) {
      serverSaved = true;
      emailSentViaServer = Boolean(data.emailSentViaServer);
    }
  } catch {
    // Backend unavailable (e.g., static GitHub Pages / Vercel / Netlify deployment)
  }

  if (!serverSaved) {
    try {
      const fallbackRecord = {
        id: 'enr_' + Date.now(),
        studentName: payload.studentName,
        studentEmail: payload.studentEmail,
        studentPhone: payload.studentPhone,
        message: payload.message || '',
        courseName: payload.courseName,
        courseDuration: payload.courseDuration || '1 Month',
        courseFee: payload.courseFee || 'N/A',
        registrationDateFormatted: new Date().toLocaleString('en-US', {
          timeZone: 'Asia/Karachi',
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        status: 'Pending Payment Contact',
        source: payload.source || 'Website Form',
      };
      const stored = JSON.parse(localStorage.getItem('nexovia_enrollments') || '[]');
      stored.unshift(fallbackRecord);
      localStorage.setItem('nexovia_enrollments', JSON.stringify(stored));
    } catch {
      // Ignore localStorage quota errors
    }
  }

  let emailSent = emailSentViaServer;
  if (!emailSentViaServer) {
    emailSent = await sendFormSubmitEmail(payload);
  }

  return {
    success: serverSaved || emailSent,
    emailSent,
  };
}

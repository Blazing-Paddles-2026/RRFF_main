'use strict';
const inquiryForm = document.getElementById('sponsor-inquiry');
const interestField = document.getElementById('interest');
const inquiryStatus = document.getElementById('inquiry-status');
const availableInterests = new Set(Array.from(interestField.options, option => option.value));
const initialInterest = new URLSearchParams(window.location.search).get('interest');
if (availableInterests.has(initialInterest)) interestField.value = initialInterest;
document.querySelectorAll('[data-interest]').forEach(link => {
  link.addEventListener('click', () => {
    if (availableInterests.has(link.dataset.interest)) interestField.value = link.dataset.interest;
  });
});
function prepareInquiry() {
  const data = new FormData(inquiryForm);
  const interest = interestField.selectedOptions[0].textContent;
  return {
    subject: 'RRFF sponsorship inquiry: ' + interest,
    body: 'Contact name: ' + data.get('name') + '\nBusiness or organization: ' + data.get('business') + '\nEmail: ' + data.get('email') + '\nArea of interest: ' + interest + '\n\n' + (data.get('message') || '')
  };
}
inquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;
  const inquiry = prepareInquiry();
  const draftUrl = 'mailto:diedra@roundrockfirefoundation.org?subject=' + encodeURIComponent(inquiry.subject) + '&body=' + encodeURIComponent(inquiry.body);
  window.location.href = draftUrl;
  inquiryStatus.textContent = 'Send the prepared message from your email app. If it did not open, use Copy inquiry and email Diedra directly.';
});
document.getElementById('copy-inquiry').addEventListener('click', async () => {
  if (!inquiryForm.reportValidity()) return;
  const inquiry = prepareInquiry();
  const text = 'To: diedra@roundrockfirefoundation.org\nSubject: ' + inquiry.subject + '\n\n' + inquiry.body;
  try {
    await navigator.clipboard.writeText(text);
    inquiryStatus.textContent = 'Inquiry copied. Paste it into an email to diedra@roundrockfirefoundation.org, review it, and send.';
  } catch {
    inquiryStatus.textContent = 'Copy is unavailable in this browser. Use Prepare email inquiry or contact Diedra directly.';
  }
});

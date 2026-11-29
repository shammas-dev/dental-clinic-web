/**
 * WhatsApp link builder utilities.
 * Includes service name when relevant and "(via website)" source tag.
 */

function sanitizeNumber(number) {
  return String(number || "").replace(/\D/g, "");
}

function interpolate(template, variables = {}) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, key) =>
    variables[key] !== undefined && variables[key] !== null
      ? String(variables[key])
      : ""
  );
}

export function buildWhatsAppUrl(config, template, variables = {}) {
  const number = sanitizeNumber(config?.whatsapp?.number);
  const text = interpolate(template, {
    clinicName: config?.clinicName || "",
    ...variables
  }).trim();

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function getBookingUrl(config) {
  return buildWhatsAppUrl(config, config?.whatsapp?.bookingMessage);
}

export function getServiceUrl(config, serviceName) {
  return buildWhatsAppUrl(config, config?.whatsapp?.serviceMessage, {
    service: serviceName
  });
}

export function getFormBookingUrl(config, formData) {
  const lines = [
    `Hi ${config.clinicName}, I would like to book an appointment. (via website)`,
    `Name: ${formData.name}`,
    `Phone: ${formData.phone}`,
    formData.service ? `Service: ${formData.service}` : null,
    formData.date ? `Preferred Date: ${formData.date}` : null,
    formData.message ? `Notes: ${formData.message}` : null
  ].filter(Boolean);

  const number = sanitizeNumber(config?.whatsapp?.number);
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}

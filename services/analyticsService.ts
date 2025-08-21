
import { type AnalyticsEvent } from '../types';

/**
 * Mock analytics service to log events to the console.
 */
const trackEvent = (eventName: AnalyticsEvent, details: object) => {
  console.log(`[Analytics] Event: ${eventName}`, details);
  // In a real application, this would send data to a service like Google Analytics.
};

export const trackCTA = (ctaName: string, details: object) => {
  trackEvent('cta_click', { ctaName, ...details });
};

export const trackFormSubmit = (formName: string, formData: object) => {
  trackEvent('form_submit', { formName, formData });
};

export const trackAccordion = (accordionName: string, details: object) => {
  trackEvent('accordion_toggle', { accordionName, ...details });
};

import { CheckGroupV2, EmailAlertChannel, AlertEscalationBuilder } from 'checkly/constructs'

const emailAlerts = new EmailAlertChannel('customer-email-alerts', {
  address: 'raccoon@checklyhq.com',
})

new CheckGroupV2('playwright-checks', {
  name: 'Playwright checks',
  alertChannels: [emailAlerts],
  alertEscalationPolicy: AlertEscalationBuilder.runBasedEscalation(1),
  browserChecks: {
  testMatch: '../tests/**/*.spec.ts',
},
})
export const profileGroup = new CheckGroupV2('profile-api-checks', {
  name: 'Profile API checks',
  alertChannels: [emailAlerts],
  alertEscalationPolicy: AlertEscalationBuilder.runBasedEscalation(1),
})

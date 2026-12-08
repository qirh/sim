import { Text } from '@react-email/components'
import { baseStyles } from '@/components/emails/_styles'
import { EmailButton, EmailLayout, EmailStrong } from '@/components/emails/components'

interface SubscriptionOfferEmailProps {
  /** Plan name as the recipient sees it, such as "Pro for Teams" or "Enterprise". */
  planName: string
  /** Organization the plan is for, or null when the recipient names it at claim. */
  organizationName: string | null
  /** Set for a sponsored offer: the date the sponsorship ends, already formatted. */
  sponsoredUntil: string | null
  inviteLink: string
  expiresInDays: number
}

export function SubscriptionOfferEmail({
  planName,
  organizationName,
  sponsoredUntil,
  inviteLink,
  expiresInDays,
}: SubscriptionOfferEmailProps) {
  const subject = organizationName ? (
    <>
      the owner of <EmailStrong>{organizationName}</EmailStrong> on the{' '}
      <EmailStrong>{planName}</EmailStrong> plan
    </>
  ) : (
    <>
      the owner of a new organization on the <EmailStrong>{planName}</EmailStrong> plan
    </>
  )
  return (
    <EmailLayout preview={`Your ${planName} plan on Sim is ready to claim`} showUnsubscribe={false}>
      <Text style={baseStyles.greeting}>Hello,</Text>
      <Text style={baseStyles.paragraph}>You were selected as {subject} on Sim.</Text>
      <Text style={baseStyles.paragraph}>
        {sponsoredUntil
          ? `The plan is sponsored until ${sponsoredUntil}, so there is nothing to pay. Accept to create the organization and choose which of your workspaces to bring.`
          : 'Review and accept to create the organization and start its plan. Billing does not begin until you accept.'}
      </Text>
      <EmailButton href={inviteLink}>Review and accept</EmailButton>
      <div style={baseStyles.divider} />
      <Text style={baseStyles.footnote}>
        This offer expires in {expiresInDays} days. If you did not expect it, you can ignore this
        email.
      </Text>
    </EmailLayout>
  )
}

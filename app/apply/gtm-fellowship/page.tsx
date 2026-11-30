import type { Metadata } from 'next'
import ApplyForm from '../../apply-form'

export const metadata: Metadata = {
  title: 'GTM Fellowship | THEOFF9 Careers',
  description: 'Apply for THEOFF9’s four-week GTM Fellowship.',
}

export default function GtmFellowshipPage() {
  return <ApplyForm roleKey="gtm-fellowship" />
}

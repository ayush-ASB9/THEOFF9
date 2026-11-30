import type { Metadata } from 'next'
import ApplyForm from '../../apply-form'

export const metadata: Metadata = {
  title: 'Founding Engineer | THEOFF9 Careers',
  description: 'Apply for the Founding Engineer role at THEOFF9.',
}

export default function FoundingEngineerPage() {
  return <ApplyForm roleKey="founding-engineer" />
}

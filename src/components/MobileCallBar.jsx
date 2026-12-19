import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

export default function MobileCallBar() {
  return (
    <div className="callbar" role="navigation" aria-label="Quick contact">
      <a href={business.phoneHref}><Icon name="phone" /> Call</a>
      <a href={business.smsHref}><Icon name="sms" /> Text photos</a>
      <a href={business.bookingUrl} target="_blank" rel="noopener" className="is-accent"><Icon name="calendar" /> Book</a>
    </div>
  )
}

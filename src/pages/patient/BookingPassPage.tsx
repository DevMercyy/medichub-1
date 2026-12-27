import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarX, CircleDot, Star, Ticket } from 'lucide-react'
import { useLive } from '../../hooks/useLive'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { bookingEvents, cancelMyBooking, myBooking } from '../../services/bookings'
import { rateableVisits, REVIEW_TAGS, submitReview } from '../../services/reviews'
import { BookingPass } from '../../components/bookings/BookingPass'
import { EmptyState, Spinner } from '../../components/ui/States'
import { BOOKING_STATUS } from '../../components/ui/StatusPill'
import { StarInput } from '../../components/ui/Stars'
import { Modal } from '../../components/ui/Modal'
import { useToast } from '../../contexts/ToastContext'
import { relTime } from '../../utils/date'
import { cn } from '../../utils/cn'

export default function BookingPassPage() {
  const { id = '' } = useParams()
  const { data: b } = useLive(() => myBooking(id), ['bookings', 'hospitals', 'hospital_services'], [id])
  const { data: events = [] } = useLive(() => bookingEvents(b?.id ?? id), ['booking_events'], [id, b?.id])
  const { data: rateable = [] } = useLive(() => (b ? rateableVisits(b.hospitalId) : []), ['bookings', 'hospital_reviews'], [b?.hospitalId])
  useDocumentTitle(b ? `Pass ${b.ref}` : 'Booking')
  const { toast } = useToast()
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const [rateOpen, setRateOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [tags, setTags] = useState<string[]>([])
  const [comment, setComment] = useState('')
  const [rateBusy, setRateBusy] = useState(false)

  if (!b) return <div className="container-app py-10"><EmptyState icon={<Ticket size={22} />} title="Booking not found" body="It may belong to another account." action={<Link to="/app/bookings" className="btn btn-primary btn-sm">My bookings</Link>} /></div>
  const cancellable = b.status === 'pending' || b.status === 'confirmed'
  const visited = b.status === 'completed' || b.status === 'checked_in' || b.status === 'in_consultation'
  const alreadyRated = visited && !rateable.some((v) => v.id === b.id)
  const canRate = visited && rateable.some((v) => v.id === b.id)

  const cancel = async () => {
    setBusy(true)
    try { await cancelMyBooking(b.id); toast('success', 'Booking cancelled', `${b.ref} was cancelled and the slot released.`); setConfirming(false) } catch (e) { toast('error', 'Booking could not be cancelled', (e as Error).message) } finally { setBusy(false) }
  }

  const sendRating = async () => {
    if (!rating) return toast('error', 'Choose a star rating first')
    setRateBusy(true)
    try {
      await submitReview(b.id, { rating, tags, comment })
      toast('success', 'Thanks for rating your visit', 'Your feedback helps other patients choose.')
      setRateOpen(false)
      setRating(0); setTags([]); setComment('')
    } catch (e) { toast('error', 'Could not post rating', (e as Error).message) } finally { setRateBusy(false) }
  }

  return (
    <div className="container-app max-w-3xl py-6">
      <Link to="/app/bookings" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-slate-600 hover:text-ink"><ArrowLeft size={16} /> My bookings</Link>
      <div className="mt-5 grid gap-8 md:grid-cols-[400px_minmax(0,1fr)]">
        <BookingPass b={b} compactActions />
        <div className="space-y-6">
          {b.reason && <div className="card p-5"><p className="text-[12.5px] font-medium text-slate-500">Reason for visit</p><p className="mt-1 text-[14.5px] text-ink">{b.reason}</p></div>}

          {/* Post-visit rating CTA */}
          {canRate && (
            <div className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600"><Star size={20} /></span>
              <div className="flex-1"><p className="text-[15px] font-semibold text-ink">How was your visit?</p><p className="text-[13px] text-slate-600">Your rating helps other patients find quality care.</p></div>
              <button onClick={() => setRateOpen(true)} className="btn btn-primary btn-sm shrink-0"><Star size={15} /> Rate visit</button>
            </div>
          )}
          {alreadyRated && (
            <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100">
              <Star size={18} className="shrink-0 text-brand-700" fill="currentColor" />
              <p className="text-[13.5px] font-medium text-brand-900">You rated this visit. <Link to={`/hospitals/${b.hospitalId}`} className="font-semibold underline">See all reviews</Link></p>
            </div>
          )}

          <section className="card p-5" aria-labelledby="hist-h">
            <h2 id="hist-h" className="text-[16px] font-semibold">Booking history</h2>
            <ol className="mt-4 space-y-4 border-l-2 border-line pl-5">
              {events.map((e) => (
                <li key={e.id} className="relative"><CircleDot size={14} className="absolute -left-[27px] top-0.5 bg-white text-brand-600" />
                  <p className="text-[14px] font-semibold text-ink">{BOOKING_STATUS[e.status].label}</p>
                  <p className="text-[12.5px] text-slate-500">{e.by === 'hospital' ? 'By the hospital' : e.by === 'patient' ? 'By you' : 'Automatically'} · {relTime(e.at)}</p>
                  {e.note && <p className="mt-0.5 text-[13px] text-slate-600">{e.note}</p>}
                </li>
              ))}
            </ol>
          </section>
          {cancellable && (
            <section className="card p-5">
              {!confirming ? (
                <button onClick={() => setConfirming(true)} className="btn btn-ghost w-full text-danger-700 hover:bg-danger-50"><CalendarX size={17} /> Cancel booking</button>
              ) : (
                <div role="alertdialog" aria-labelledby="cx-h">
                  <p id="cx-h" className="text-[15px] font-semibold">Cancel this booking?</p>
                  <p className="mt-1 text-[13.5px] text-slate-600">Your place will be released for someone else.</p>
                  <div className="mt-4 flex gap-2"><button onClick={() => setConfirming(false)} className="btn btn-secondary flex-1">Keep it</button><button onClick={cancel} disabled={busy} className="btn btn-danger flex-1">{busy && <Spinner />} Yes, cancel</button></div>
                </div>
              )}
            </section>
          )}
        </div>
      </div>

      {/* Rating modal */}
      <Modal open={rateOpen} onClose={() => setRateOpen(false)} title="Rate your visit" size="sm">
        <div className="space-y-4">
          <p className="text-[13.5px] text-slate-600">{b.serviceName} at {b.hospitalName}</p>
          <div>
            <p className="text-[13px] font-medium text-slate-700">Your rating</p>
            <div className="mt-2"><StarInput value={rating} onChange={setRating} /></div>
          </div>
          <div>
            <p className="text-[13px] font-medium text-slate-700">Tags (choose up to 4)</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {REVIEW_TAGS.map((t) => { const on = tags.includes(t); return (
                <button key={t} type="button" aria-pressed={on} onClick={() => setTags(on ? tags.filter((x) => x !== t) : [...tags, t].slice(0, 4))}
                  className={cn('rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 transition', on ? 'bg-ink text-white ring-ink' : 'bg-white text-slate-700 ring-line hover:ring-slate-300')}>{t}</button>
              ) })}
            </div>
          </div>
          <div>
            <label className="text-[13px] font-medium text-slate-700" htmlFor="rv-comment">Comment (optional)</label>
            <textarea id="rv-comment" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={600} rows={3} placeholder="Anything other patients should know?" className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-2 text-[14px] focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100" />
          </div>
          <p className="text-[11.5px] text-slate-500">Shown with your first name and initial only.</p>
          <div className="flex gap-2">
            <button onClick={() => setRateOpen(false)} className="btn btn-secondary flex-1">Cancel</button>
            <button onClick={sendRating} disabled={rateBusy || !rating} className="btn btn-primary flex-1">{rateBusy ? <><Spinner /> Posting…</> : 'Post rating'}</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

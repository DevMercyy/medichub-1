import { Component, type ErrorInfo, type ReactNode } from 'react'
import { CircleAlert, RefreshCw } from 'lucide-react'

interface Props { children: ReactNode }
interface State { error: Error | null }

/** Catches unhandled React render errors and shows a recoverable UI instead of a blank page. */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    // In production this could be sent to an error tracking service
    console.error('[Medic Hub] Unhandled render error:', error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  override render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-danger-50 text-danger-600">
            <CircleAlert size={32} />
          </span>
          <div>
            <h1 className="text-[22px] font-semibold text-ink">Something went wrong</h1>
            <p className="mt-1 max-w-sm text-[14px] text-slate-600">
              Medic Hub ran into a problem. Refreshing usually fixes it. If you were in the middle of a booking, your place may still be held — check your bookings page.
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => window.location.reload()} className="btn btn-primary btn-sm">
              <RefreshCw size={15} /> Refresh page
            </button>
            <button onClick={this.reset} className="btn btn-secondary btn-sm">
              Try again
            </button>
          </div>
          {process.env.NODE_ENV !== 'production' && (
            <details className="mt-4 max-w-xl text-left">
              <summary className="cursor-pointer text-[12px] text-slate-500">Error details (dev only)</summary>
              <pre className="mt-2 overflow-auto rounded-xl bg-white p-3 text-[11px] text-danger-700 ring-1 ring-line">
                {this.state.error.message}{'\n'}{this.state.error.stack}
              </pre>
            </details>
          )}
        </div>
      )
    }
    return this.props.children
  }
}

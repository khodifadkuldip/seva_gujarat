import { Component } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-gov-red" />
            </div>
            <h2 className="text-xl font-bold text-text-primary dark:text-white mb-2">
              કંઈક ખોટું થયું
            </h2>
            <p className="text-sm text-text-muted dark:text-gray-400 mb-6">
              કૃપા કરીને પેજને ફરીથી લોડ કરો અથવા પછીથી ફરી પ્રયાસ કરો.
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null })
                window.location.reload()
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gov-blue text-white rounded-lg hover:bg-gov-blue-dark transition-colors text-sm font-medium"
            >
              <RefreshCw className="w-4 h-4" />
              ફરીથી લોડ કરો
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

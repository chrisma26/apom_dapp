import { useState, useCallback } from 'react'
import { showSuccessToast, showErrorToast } from '@/components/ui/toast-notifications'

interface UseAsyncActionOptions {
  successMessage?: string
  errorMessage?: string
  onSuccess?: () => void
  onError?: (error: Error) => void
}

export const useAsyncAction = (options: UseAsyncActionOptions = {}) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const execute = useCallback(async (asyncFunction: () => Promise<void>) => {
    try {
      setLoading(true)
      setError(null)
      
      // Simulate network delay for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1500))
      await asyncFunction()
      
      if (options.successMessage) {
        showSuccessToast(options.successMessage)
      }
      
      options.onSuccess?.()
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An unknown error occurred')
      setError(error)
      
      if (options.errorMessage) {
        showErrorToast(options.errorMessage, error.message)
      }
      
      options.onError?.(error)
    } finally {
      setLoading(false)
    }
  }, [options])

  return { loading, error, execute }
}

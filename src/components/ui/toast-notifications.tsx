import { toast } from "sonner"
import { CheckCircle, AlertCircle, Info, XCircle } from "lucide-react"

export const showSuccessToast = (message: string, description?: string) => {
  toast.success(message, {
    description,
    icon: <CheckCircle className="w-4 h-4" />,
    duration: 4000,
  })
}

export const showErrorToast = (message: string, description?: string) => {
  toast.error(message, {
    description,
    icon: <XCircle className="w-4 h-4" />,
    duration: 5000,
  })
}

export const showInfoToast = (message: string, description?: string) => {
  toast.info(message, {
    description,
    icon: <Info className="w-4 h-4" />,
    duration: 3000,
  })
}

export const showWarningToast = (message: string, description?: string) => {
  toast.warning(message, {
    description,
    icon: <AlertCircle className="w-4 h-4" />,
    duration: 4000,
  })
}

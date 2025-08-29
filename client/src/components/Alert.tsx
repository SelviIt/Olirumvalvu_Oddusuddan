export type AlertType = "success" | "warning" | "error" | "info";

export interface AlertProps {
  type: AlertType;
  message: string;
  className?: string;
  action?: React.ReactElement;
}

const alertStyles: Record<AlertType, string> = {
  success: "bg-green-100 text-green-800 border-green-600",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-600",
  error: "bg-red-100 text-red-800 border-red-600",
  info: "bg-blue-100 text-blue-800 border border-blue-600",
};

const Alert: React.FC<AlertProps> = ({
  type,
  message,
  className = "",
  action,
}) => {
  return (
    <div
      className={`p-4 rounded-lg ${alertStyles[type]} flex items-center justify-between ${className}`}
      role="alert"
    >
      <div className="flex items-center">
        <strong className="font-bold text-sm mr-4 capitalize">{type}!</strong>
        <span className="block text-sm sm:inline max-sm:mt-2">{message}</span>
      </div>
      {action}
    </div>
  );
};

export default Alert;

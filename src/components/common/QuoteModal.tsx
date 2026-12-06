import { ConsultationForm } from '../forms/ConsultationForm';
import { Modal } from '../ui/Modal';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  source?: string;
}

export function QuoteModal({
  isOpen,
  onClose,
  title = 'Request a Free Solar Quote',
  subtitle = 'Share a few details and preview our consultation booking experience.',
  source = 'modal-quote',
}: QuoteModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      maxWidthClass="max-w-lg"
    >
      <ConsultationForm source={source} compact />
    </Modal>
  );
}

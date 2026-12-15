import ServiceDetailPage from '@/components/Services/ServiceDetailPage';
import { servicePageData } from '@/components/Services/servicePageData';

const s = servicePageData.social;
export const metadata = { title: s.meta[0], description: s.meta[1] };

export default function Page() {
  return <ServiceDetailPage id="social" />;
}

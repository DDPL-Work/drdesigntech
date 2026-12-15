'use client';

import BookCallModal from './BookCallModal';
import CommandSearchModal from './CommandSearchModal';
import GrowthRoiModal from './GrowthRoiModal';
import ProposalEstimatorModal from './ProposalEstimatorModal';
import QuickRail from './QuickRail';
import SmartNudge from './SmartNudge';
import SmartToolsDrawer from './SmartToolsDrawer';
import { SmartToolsProvider } from './SmartToolsProvider';
import TrackRequestModal from './TrackRequestModal';

export default function SmartToolsBundle() {
  return (
    <SmartToolsProvider>
      <QuickRail />
      <SmartToolsDrawer />
      <ProposalEstimatorModal />
      <BookCallModal />
      <GrowthRoiModal />
      <CommandSearchModal />
      <TrackRequestModal />
      <SmartNudge />
    </SmartToolsProvider>
  );
}

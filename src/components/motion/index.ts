// تصدير مكونات الحركة بطريقة متوافقة مع حدود العميل
import MotionWrapperComponent from './MotionWrapper';
import { FadeUp as FadeUpComponent, FadeLeft as FadeLeftComponent, FadeRight as FadeRightComponent, AOSWrapper as AOSWrapperComponent } from './motion-components';

// الصادرات المسماة
export const MotionWrapper = MotionWrapperComponent;
export const FadeUp = FadeUpComponent;
export const FadeLeft = FadeLeftComponent;
export const FadeRight = FadeRightComponent;
export const AOSWrapper = AOSWrapperComponent;


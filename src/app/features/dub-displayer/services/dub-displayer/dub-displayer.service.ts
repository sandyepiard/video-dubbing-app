import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DubDisplayerService {
  private readonly _sectionDurationInSeconds = signal(10);

  sectionDurationInSeconds = this._sectionDurationInSeconds.asReadonly();

  getLeftPixelsPositionFromTimeCodeInSegment(timeCodeInSeconds: number, containerWidthInPixels: number, zeroSecondOffsetPositionInPixels: number): number {
    const timeCodeOnSectionDurationInSeconds = timeCodeInSeconds % this.sectionDurationInSeconds();
    return this.getLeftPixelsPositionFromTimeCodeOnSectionDurationInSegment(timeCodeOnSectionDurationInSeconds, containerWidthInPixels, zeroSecondOffsetPositionInPixels);
  }

  private getLeftPixelsPositionFromTimeCodeOnSectionDurationInSegment(timeCodeOnSectionDurationInSeconds: number, containerWidthInPixels: number, zeroSecondOffsetPositionInPixels: number): number {
    const timeCodeInLeftPixelsWithoutOffset = (timeCodeOnSectionDurationInSeconds * containerWidthInPixels) / this.sectionDurationInSeconds();

    const timeCodeInLeftPixelsWithOffset = timeCodeInLeftPixelsWithoutOffset - zeroSecondOffsetPositionInPixels
    return timeCodeInLeftPixelsWithOffset;
  }
}
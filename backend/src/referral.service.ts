import { Injectable } from '@nestjs/common';
import { ReferralData, SendCodeResponse } from './referral.types';

@Injectable()
export class ReferralService {
  private readonly mockData: ReferralData = {
    userName: 'John Doe',
    referralCode: '0180YNUP',
    creditsEarned: 100,
    readyToUse: 60,
    creditRedeemed: 40,
    referralsMade: 5,
    referralsThisYear: 12,
    referralCap: 25,
    friendDiscount: 40,
    rewardPerReferral: 20,
    friendsReferred: [
      { name: 'Alice Smith', status: 'completed' },
      { name: 'Bob Johnson', status: 'pending' },
      { name: 'Carol Davis', status: 'completed' },
      { name: 'David Wilson', status: 'completed' },
      { name: 'Emma Brown', status: 'pending' },
    ],
  };

  getReferralData(): ReferralData {
    return this.mockData;
  }

  sendReferralCode(code: string): SendCodeResponse {
    const timestamp = new Date().toISOString();
    console.log(`Referral code ${code} sent at ${timestamp}`);

    return {
      success: true,
      message: `Referral code ${code} sent successfully!`,
    };
  }
}

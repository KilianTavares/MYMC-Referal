import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ReferralService } from './referral.service';
import { ReferralData, SendCodeResponse } from './referral.types';

@Resolver()
export class ReferralResolver {
  constructor(private readonly referralService: ReferralService) {}

  @Query(() => ReferralData)
  referralData(): ReferralData {
    return this.referralService.getReferralData();
  }

  @Mutation(() => SendCodeResponse)
  sendReferralCode(@Args('code') code: string): SendCodeResponse {
    return this.referralService.sendReferralCode(code);
  }
}
import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Friend {
  @Field()
  name: string;

  @Field()
  status: string;
}

@ObjectType()
export class ReferralData {
  @Field()
  userName: string;

  @Field()
  referralCode: string;

  @Field(() => Int)
  creditsEarned: number;

  @Field(() => Int)
  readyToUse: number;

  @Field(() => Int)
  creditRedeemed: number;

  @Field(() => Int)
  referralsMade: number;

  @Field(() => Int)
  referralsThisYear: number;

  @Field(() => Int)
  referralCap: number;

  @Field(() => Int)
  friendDiscount: number;

  @Field(() => Int)
  rewardPerReferral: number;

  @Field(() => [Friend])
  friendsReferred: Friend[];
}

@ObjectType()
export class SendCodeResponse {
  @Field()
  success: boolean;

  @Field()
  message: string;
}

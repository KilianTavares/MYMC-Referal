import { gql } from '@apollo/client';

export const GET_REFERRAL_DATA = gql`
  query GetReferralData {
    referralData {
      userName
      referralCode
      creditsEarned
      readyToUse
      creditRedeemed
      referralsMade
      referralsThisYear
      referralCap
      friendDiscount
      rewardPerReferral
      friendsReferred {
        name
        status
      }
    }
  }
`;

export const SEND_REFERRAL_CODE = gql`
  mutation SendReferralCode($code: String!) {
    sendReferralCode(code: $code) {
      success
      message
    }
  }
`;
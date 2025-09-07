import { Test, TestingModule } from '@nestjs/testing';
import { ReferralService } from './referral.service';

describe('ReferralService', () => {
  let service: ReferralService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReferralService],
    }).compile();

    service = module.get<ReferralService>(ReferralService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return referral data', () => {
    const data = service.getReferralData();
    expect(data).toBeDefined();
    expect(data.referralCode).toBe('0180YNUP');
    expect(data.creditsEarned).toBe(100);
  });

  it('should send referral code and log', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const result = service.sendReferralCode('TEST123');

    expect(result.success).toBe(true);
    expect(result.message).toContain('TEST123');
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('Referral code TEST123 sent at'),
    );
  });
});

import { buildDeepLink, parseDeepLink } from '../src/features/sharing/shareService';

describe('Share & Deep Link Parsing', () => {
  it('builds a valid scoreline deep link', () => {
    expect(buildDeepLink('team', '133604')).toBe('scoreline://item/team/133604');
    expect(buildDeepLink('league', '4328')).toBe('scoreline://item/league/4328');
  });

  it('parses valid team, league, and player deep links', () => {
    expect(parseDeepLink('scoreline://item/team/133604')).toEqual({
      type: 'team',
      id: '133604',
    });
    expect(parseDeepLink('scoreline://item/league/4328')).toEqual({
      type: 'league',
      id: '4328',
    });
    expect(parseDeepLink('scoreline://item/player/34145937')).toEqual({
      type: 'player',
      id: '34145937',
    });
  });

  it('returns null for unsupported types or invalid URLs', () => {
    expect(parseDeepLink('scoreline://item/stadium/999')).toBeNull();
    expect(parseDeepLink('scoreline://item/team/')).toBeNull();
    expect(parseDeepLink('https://example.com/item/team/133604')).toBeNull();
    expect(parseDeepLink('')).toBeNull();
  });
});


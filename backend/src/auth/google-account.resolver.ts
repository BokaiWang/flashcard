import { Injectable } from '@nestjs/common';
import {
  AuthenticationRegistry,
  OidcAccountResolver,
  type OidcProfile,
} from '@nestjs/authentication';
import { googleOidcOptions } from '../config/google-oidc.js';
import { normalizeEmail, UsersService } from '../users/users.service.js';

@Injectable()
export class GoogleAccountResolver extends OidcAccountResolver {
  constructor(
    private readonly usersService: UsersService,
    registry: AuthenticationRegistry,
  ) {
    super();
    if (googleOidcOptions) registry.registerHandler('oidc', this);
  }

  async resolveUser(profile: OidcProfile): Promise<{ id: string } | null> {
    const { provider, subject } = profile;
    if (provider !== 'google') return null;

    const linked = await this.usersService.findByIdentity(provider, subject);
    if (linked) return linked;

    const email = normalizeEmail(profile.email ?? '');
    // Google may have verified a third-party address in the past without hosting it.
    const hostedDomain = profile.claims.hd;
    if (
      !email ||
      !profile.emailVerified ||
      (!email.endsWith('@gmail.com') &&
        !(typeof hostedDomain === 'string' && hostedDomain))
    ) {
      return null;
    }

    const { given_name: givenName, family_name: familyName } = profile.claims;
    return this.usersService.linkIdentity(provider, subject, {
      email,
      firstName:
        (typeof givenName === 'string' && givenName.trim()) ||
        profile.name?.trim() ||
        'Google user',
      lastName: (typeof familyName === 'string' && familyName.trim()) || '',
    });
  }
}

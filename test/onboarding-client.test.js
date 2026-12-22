import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const signup = readFileSync(new URL('../src/auth/signup.html', import.meta.url), 'utf8');

test('signup submits workflows through the generic data-prefix send action', () => {
    assert.match(signup, /data-prefix='\["", "uniqueEmail", "uniqueHost", "onboardOrganization"\]'/);
    assert.match(signup, /actions="disabled, validate\(#signup-form\), signUp, signIn, action\(#signup-show-progress\), send\(onboardOrganization\), action\(#signup-show-complete\)"/);
    assert.match(signup, /onboardOrganization-key="\$data\.execute" value="workflow\.onboardOrganization"/);
    assert.doesNotMatch(signup, /workflow="|\$workflow\(/);
});

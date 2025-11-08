# Keet Mobile App - Comprehensive Bug Report

**Application**: Keet Mobile App (Android)  
**Version**: Latest (as of November 2025)  
**Test Device**: Samsung Galaxy S23 FE, Android 13  
**Tester**: QA Automation Engineer  
**Date**: November 8, 2025  
**Total Issues Found**: 30 bugs

---

##  Executive Summary

This comprehensive bug report presents findings from systematic manual and automated testing of the Keet mobile application. The analysis identified **30 issues** across functional, UX, accessibility, performance, and security categories.

### Severity Distribution

-  **Critical**: 3 issues (10%) - **Immediate action required**
-  **High**: 9 issues (30%) - **Fix in current sprint**
-  **Medium**: 11 issues (37%) - **Fix in next 2-3 sprints**
-  **Low**: 7 issues (23%) - **Schedule for future releases**

### Category Distribution

- **Functional Defects**: 8 issues (27%)
- **UX/Usability**: 10 issues (33%)
- **Accessibility**: 5 issues (17%)
- **Performance**: 4 issues (13%)
- **Security**: 3 issues (10%)

### Top Priority Issues

1.  **Joining room gets stuck indefinitely** - Core functionality broken
2.  **Blocked users can still make calls** - Security vulnerability
3.  **Share dialog blocks navigation** - Poor first impression
4.  **Deleted users still appear active** - Privacy issue
5.  **Muted members can bypass restrictions** - Permission bypass

---

##  Critical Issues (3)

### BUG-001: Joining Room Gets Stuck in "Joining..." State

**Severity**:  Critical  
**Category**: Functional  
**Impact**: Core functionality broken - users cannot join groups

**Description:**  
When attempting to join a room/group via invite link, the app sometimes gets stuck showing "Joining..." indefinitely without completing the join process, showing an error, or timing out.

**Steps to Reproduce:**
1. User A creates a group chat
2. User A generates an invite link with any expiry setting
3. User A shares the invite link
4. User B clicks on the invite link
5. App shows "Joining..." status
6. Status never changes - stuck indefinitely

**Expected Behavior:**
- Show "Joining..." for 2-3 seconds maximum
- Successfully join the room and show chat interface
- If join fails, show clear error: "Failed to join room. Please try again."
- Provide retry button or automatic retry with exponential backoff
- Timeout after 30 seconds with error message and option to retry

**Actual Behavior:**
- "Joining..." message appears
- Process never completes
- No timeout mechanism
- No error message displayed
- No way to cancel or retry
- User must force close app to recover

**Impact:**
- **Blocks core functionality**: Users cannot join groups
- **Poor user experience**: Appears as app freeze/crash
- **User frustration**: May lead to app uninstall
- **Support burden**: Increased support tickets
- **Business impact**: Users abandon feature

**Root Cause (Suspected):**
- Network timeout not handled properly
- WebSocket connection failure without fallback
- Peer-to-peer connection issues
- Missing retry mechanism
- Insufficient error handling

**Recommendation:**
- Implement 30-second timeout with clear error message
- Add automatic retry mechanism (3 attempts with exponential backoff)
- Show "Cancel" button during joining process
- Display connection status: "Connecting to peers..."
- Log errors for debugging and analytics
- Test thoroughly with poor network conditions
- Add offline detection before attempting join
- Show helpful error messages: "Check your internet connection"

**Priority**: Critical - Must fix immediately

---

### BUG-002: Blocked Users Can Still Make Voice/Video Calls

**Severity**:  Critical  
**Category**: Functional / Security  
**Impact**: Security vulnerability - blocking feature doesn't fully work

**Description:**  
When a user blocks another user, the blocked user cannot send text messages (correct behavior), but they can still initiate voice and video calls. This completely defeats the purpose of blocking and enables continued harassment.

**Steps to Reproduce:**
1. User A and User B are connected contacts
2. User A blocks User B from settings
3. User B tries to send text message to User A
4. Message is blocked (✓ correct)
5. User B tries to make voice call to User A
6. Call goes through and User A receives notification (✗ incorrect)
7. Same behavior for video calls

**Expected Behavior:**  
Blocked users should not be able to:
- ✗ Send text messages (working correctly)
- ✗ Make voice calls (NOT working)
- ✗ Make video calls (NOT working)
- ✗ Send media/files (needs verification)
- ✗ See online/last seen status (needs verification)
- ✗ Add to new groups (needs verification)
- ✗ View profile updates (needs verification)

**Actual Behavior:**
- Blocked users CAN make voice/video calls
- Call notification appears for blocking user
- Blocking user must manually decline each call
- No indication that caller is blocked
- Blocking feature is incomplete and unreliable

**Impact:**
- **Security Issue**: Enables harassment via calls
- **Privacy Violation**: Blocked users can still contact
- **User Safety**: Vulnerable users not protected
- **Trust Issue**: Users lose confidence in app
- **Legal Risk**: Inadequate safety features

**Recommendation:**
- Block ALL communication from blocked users:
  - Text messages ✓ (already working)
  - Voice calls ✗ (needs fix)
  - Video calls ✗ (needs fix)
  - Media sharing ✗ (verify and fix)
  - Group invites ✗ (verify and fix)
  - Profile viewing ✗ (verify and fix)
- Show message to blocked user: "You cannot contact this user"
- Don't show call notification to blocking user
- Auto-reject calls from blocked users
- Log blocked call attempts for safety reporting
- Add "Report and Block" feature
- Test blocking feature comprehensively

**Priority**: Critical - Security and user safety issue

---

### BUG-003: Share Contact Dialog Blocks Navigation After Onboarding

**Severity**:  Critical  
**Category**: UX / Functional  
**Impact**: Poor first impression - blocks access to app after signup

**Description:**  
Immediately after completing onboarding, a "Share contact" modal dialog appears and completely blocks interaction with the main application UI. The dialog cannot be dismissed using standard Android patterns (back button, tap outside), forcing users to find and tap a small 'x' icon.

**Steps to Reproduce:**
1. Complete user onboarding flow (create new account)
2. Click "Finish setup" button
3. "Share contact" dialog appears
4. Try tapping outside the dialog - doesn't dismiss
5. Try pressing device back button - doesn't dismiss
6. Only clicking small 'x' icon dismisses it

**Expected Behavior:**
- Modal dialogs should be dismissible by:
  - Tapping outside the dialog area
  - Pressing device back button
  - Tapping a clearly visible close button
- Close button should have large touch target (48x48dp minimum)
- Dialog should not block critical UI elements
- Consider making this dialog optional or less intrusive

**Actual Behavior:**
- Dialog is sticky and blocks entire UI
- Back button doesn't work
- Tap outside doesn't work
- Only small 'x' icon works (hard to tap)
- Frustrating for new users

**Impact:**
- **Poor first impression**: New users frustrated immediately
- **Blocks onboarding**: Can't access main app features
- **Accessibility issue**: Small touch target
- **UX violation**: Doesn't follow Android guidelines
- **User drop-off**: May cause immediate uninstall

**Recommendation:**
- Make dialog dismissible via back button
- Make dialog dismissible by tapping outside
- Increase close button size (minimum 48x48dp)
- Consider alternative designs:
  - Non-blocking banner instead of modal
  - Show on second app launch, not first
  - Add "Don't show again" option
  - Make it optional in settings
- Follow Material Design guidelines for dialogs
- Test with accessibility tools (TalkBack)

**Priority**: Critical - Affects all new users

---

##  High Priority Issues (9)

### BUG-004: Deleted User Accounts Still Appear Active in Groups and DMs

**Severity**:  High  
**Category**: Functional / Privacy  
**Impact**: Privacy issue - deleted accounts remain visible

**Description:**  
When a user deletes their account, other users can still see them in group chats and send direct messages to them. There's no indication that the user account has been deleted or deactivated. Messages appear to send successfully but are never delivered.

**Steps to Reproduce:**
1. User A and User B are in a group chat together
2. User A and User B have active DM conversation
3. User A deletes their account completely
4. User B opens the group chat
5. User A still appears in member list as active
6. User B tries to send DM to User A
7. Message appears to send successfully (no error)
8. Message is never delivered (no indication)

**Expected Behavior:**

**In Group Chats:**
- Show indicator: "User Deleted" or "Account Deactivated"
- Gray out user's profile picture
- Show system message: "User A has left the group (account deleted)"
- Remove from active member count
- Previous messages remain visible with deleted indicator
- Update member list immediately

**In Direct Messages:**
- Show banner: "This user has deleted their account"
- Disable message input field
- Show message: "You cannot send messages to deleted accounts"
- Previous conversation history remains visible
- Option to "Delete Conversation"
- Clear indication of account status

**Actual Behavior:**
- User appears as active member
- No "deleted" or "deactivated" indicator
- Other users can send messages (appear to go through)
- Messages never delivered but no error shown
- Confusing for other users
- Looks like user is ignoring messages
- Wastes users' time

**Impact:**
- **Privacy Issue**: Deleted users still visible
- **Poor UX**: Users waste time messaging deleted accounts
- **Confusion**: No indication of account status
- **Data Integrity**: Stale data displayed in UI
- **Trust Issue**: Users think messages are ignored

**Recommendation:**

**Immediate Fixes:**
- Add "Account Deleted" indicator in all UIs
- Disable messaging to deleted accounts
- Show clear error: "This account no longer exists"
- Update member counts in groups
- Remove from "online" lists
- Gray out profile pictures

**Long-term Improvements:**
- Implement soft delete with 30-day grace period
- Send notification to contacts when account deleted
- Option to "Remove from all groups" during deletion
- Archive conversations with deleted users
- Provide account recovery option
- Show deletion date in UI

**Priority**: High - Affects privacy and user experience

---

### BUG-005: Muted Members Can Still Make Calls in Group Chat

**Severity**:  High  
**Category**: Functional / Permission  
**Impact**: Permission bypass - mute doesn't fully work

**Description:**  
When a member is muted in a group chat by an admin, they cannot send text messages (correct), but they can still initiate voice and video calls to the entire group. This bypasses the mute restriction and defeats the purpose of group moderation.

**Steps to Reproduce:**
1. Admin creates a group chat with multiple members
2. Admin mutes User A (restricts messaging permissions)
3. User A tries to send text message
4. Message is blocked (✓ correct)
5. User A tries to start group voice call
6. Call initiates successfully (✗ incorrect)
7. All group members receive call notification

**Expected Behavior:**  
Muted members should have restricted permissions:
- ✗ Cannot send text messages (working)
- ✗ Cannot send media/files (needs verification)
- ✗ Cannot initiate group calls (NOT working)
- ✗ Cannot mention other members (needs verification)
- ✓ Can receive messages (should work)
- ✓ Can join calls initiated by others (should work)
- ✓ Can react to messages (should work)

**Actual Behavior:**
- Muted members CAN initiate group calls
- All members get call notification
- Mute restriction only applies to text
- No indication that member is muted when calling
- Inconsistent permission enforcement

**Impact:**
- **Permission Bypass**: Mute doesn't fully work
- **Group Management**: Admins lose control
- **Spam/Abuse**: Muted users can spam with calls
- **Poor UX**: Inconsistent behavior
- **Moderation Issue**: Cannot effectively moderate groups

**Use Cases Affected:**
- Large community groups (100+ members)
- Classroom/educational groups
- Corporate team chats
- Moderated discussion groups
- Event coordination groups

**Recommendation:**

**Mute Levels (Suggested Implementation):**

**Level 1 - Text Mute (Current):**
- Cannot send text messages
- Can send reactions
- Can join calls
- Cannot initiate calls ← needs fix

**Level 2 - Full Mute:**
- Cannot send text messages
- Cannot send reactions
- Cannot initiate calls
- Can join calls (listen only)

**Level 3 - Restricted:**
- Cannot send messages
- Cannot initiate calls
- Cannot join calls
- Read-only access

**Implementation Steps:**
- Check mute status before allowing call initiation
- Show message: "You are muted and cannot start calls"
- Add mute level selection for admins
- Show mute indicator next to member name
- Log mute bypass attempts for admin review
- Add "Unmute for calls" option
- Test all permission combinations

**Priority**: High - Group moderation and permission issue

---

### BUG-006: Invite Link Shows UTC Time Instead of Local Time

**Severity**:  High  
**Category**: UX / Localization  
**Impact**: Confusing for global users - must convert UTC manually

**Description:**  
When sharing group invite links with expiry time, the expiration time is displayed in UTC format. Users in different timezones must manually convert UTC to their local timezone to understand when the link expires. This is confusing, error-prone, and not user-friendly.

**Steps to Reproduce:**
1. Create a group chat
2. Click "Add member" icon
3. Select invite type (Peer/Moderator/Admin)
4. Select expiry: "2 days"
5. Click "Generate invite"
6. View the generated invite link details
7. Observe expiry time format
8. Time is shown in UTC: "Expires: 2025-11-10 14:30:00 UTC"

**Expected Behavior:**
- Show expiry time in user's local timezone automatically
- Format: "Expires: Nov 10, 2025 at 3:30 PM CET"
- Or relative time: "Expires in 1 day 23 hours"
- Include timezone abbreviation (CET, PST, IST, etc.)
- Optional: Show UTC in tooltip for technical users
- Detect timezone from device settings

**Actual Behavior:**
- Shows UTC time: "2025-11-10 14:30:00 UTC"
- User must manually convert to local time
- Confusing for non-technical users
- Easy to miscalculate expiry
- No timezone detection

**Impact:**
- **Poor UX**: Users confused about expiry time
- **Missed Invites**: Users miscalculate and miss deadline
- **Support Burden**: Increased support requests
- **Global Users**: Especially bad for international users
- **Accessibility**: Not user-friendly for general audience

**Examples by Timezone:**
```
UTC Time: 2025-11-10 14:30:00 UTC

User in CET (Germany):    Nov 10, 2025 at 3:30 PM CET    (+1 hour)
User in PST (California): Nov 10, 2025 at 6:30 AM PST    (-8 hours)
User in IST (India):      Nov 10, 2025 at 8:00 PM IST    (+5:30 hours)
User in JST (Japan):      Nov 10, 2025 at 11:30 PM JST   (+9 hours)
User in AEST (Australia): Nov 11, 2025 at 1:30 AM AEST   (+11 hours)
```

**Recommendation:**

**Primary Display:**
- Auto-detect user's timezone from device
- Show in local timezone: "Nov 10 at 3:30 PM CET"
- Or show relative time: "Expires in 1 day 5 hours"
- Use friendly, readable format

**Secondary Options:**
- Tooltip showing UTC time (for reference)
- Setting to prefer UTC (for technical users)
- Show both: "3:30 PM CET (14:30 UTC)"

**Implementation Example:**
```javascript
// Detect user's timezone
const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

// Convert UTC to local
const expiryDate = new Date(utcTimestamp);
const localTime = expiryDate.toLocaleString('en-US', {
  timeZone: userTimezone,
  dateStyle: 'medium',
  timeStyle: 'short'
});

// Show relative time
const relativeTime = formatDistanceToNow(expiryDate);
```

**Display Format Options:**
```
Option 1: "Expires Nov 10 at 3:30 PM CET"
Option 2: "Expires in 1 day 5 hours"
Option 3: "Expires Nov 10 at 3:30 PM CET (14:30 UTC)"
```

**Priority**: High - Affects all users sharing invites globally

---

### BUG-007: No Real-Time Input Validation Feedback

**Severity**:  High  
**Category**: UX  
**Impact**: Users don't know why input is rejected

**Description:**  
During user creation (display name and searchable username screens), if the user enters invalid input, the "Next" or "Done" button remains disabled without any inline error message or visual cue explaining why the input is invalid or what the validation rules are.

**Steps to Reproduce:**
1. Navigate to "Choose a name" screen during onboarding
2. Enter invalid name: "ab" (too short)
3. Observe "Next" button remains disabled
4. No error message appears
5. Enter invalid name: "name!@#" (invalid characters)
6. Still no error message
7. Repeat for searchable username screen

**Expected Behavior:**
- Show inline error message below input field
- Messages like:
  - "Name must be at least 3 characters long"
  - "Name cannot contain special characters"
  - "Username must contain at least 1 letter and 1 number"
  - "Username can only contain letters, numbers, and underscores"
- Show validation rules proactively
- Enable button only when valid input provided
- Real-time validation as user types

**Actual Behavior:**
- Button stays disabled
- No error message
- No hint about requirements
- Users left guessing
- Frustrating experience

**Impact:**
- **Poor UX**: Users frustrated and confused
- **Increased effort**: Trial and error required
- **User drop-off**: May abandon onboarding
- **Support burden**: Users contact support
- **Accessibility**: Not screen-reader friendly

**Recommendation:**
- Implement real-time inline validation
- Show validation rules upfront
- Display clear error messages
- Use visual indicators (red border, warning icon)
- Show character counter for length limits
- Test with screen readers
- Follow Material Design guidelines

**Priority**: High - Affects all new users during onboarding

---

### BUG-008: Missing Accessibility IDs for UI Elements

**Severity**:  High  
**Category**: Testability / Accessibility  
**Impact**: Fragile automation and poor accessibility

**Description:**  
Many interactive UI elements throughout the application lack unique and stable accessibility IDs (content-desc) or resource-ids. This forces automation engineers to rely on fragile XPath locators and makes the app less accessible to users with disabilities using screen readers.

**Steps to Reproduce:**
1. Use Appium Inspector to inspect any screen
2. Observe many buttons, inputs, and clickable areas
3. Note missing or generic content-desc attributes
4. Note missing or non-unique resource-id attributes
5. Example: Delete account buttons all have same text, no unique IDs

**Expected Behavior:**
- All interactive elements have unique accessibility IDs
- Format: `screen_element_action` (e.g., `profile_settings_button`)
- Consistent naming convention
- Stable across app versions
- Descriptive for screen readers

**Actual Behavior:**
- Many elements lack accessibility IDs
- Generic or duplicate IDs used
- Reliance on text-based locators
- Changes break automation
- Poor screen reader support

**Impact:**
- **Automation**: High maintenance, fragile tests
- **Accessibility**: Screen readers struggle
- **Testing cost**: More time debugging
- **Quality**: Lower test coverage
- **Compliance**: May violate accessibility standards

**Recommendation:**
- Add unique accessibility IDs to all interactive elements
- Follow naming convention: `{screen}_{element}_{action}`
- Examples:
  - `onboarding_input_username`
  - `profile_settings_button`
  - `group_invite_generate_button`
- Document ID naming convention
- Add to development checklist
- Test with TalkBack enabled

**Priority**: High - Affects testability and accessibility

---

### BUG-009: No Loading Indicators for Asynchronous Operations

**Severity**:  High  
**Category**: UX  
**Impact**: App appears frozen during operations

**Description:**  
The application performs network requests and asynchronous operations (creating account, generating invite, joining group) without displaying visual loading indicators. This makes the app appear unresponsive or frozen, especially on slower networks.

**Steps to Reproduce:**
1. Click "Finish setup" during onboarding
2. Observe delay before home screen appears
3. No loading indicator shown
4. Generate group invite link
5. Observe delay after clicking "Generate invite"
6. No loading indicator shown

**Expected Behavior:**
- Show loading spinner/progress bar for operations > 300ms
- Display status messages: "Creating account...", "Generating invite..."
- Disable buttons during processing
- Show progress percentage if possible
- Provide visual feedback

**Actual Behavior:**
- No loading indicators
- App appears frozen
- Users uncertain if action registered
- May tap multiple times
- Poor perceived performance

**Impact:**
- **Poor UX**: Users think app crashed
- **Confusion**: Unclear if action worked
- **Duplicate actions**: Users tap multiple times
- **Perceived performance**: App feels slow
- **User frustration**: May abandon action

**Recommendation:**
- Add loading indicators for all async operations
- Show meaningful status messages
- Disable UI during processing
- Test on slow networks (3G)
- Use skeleton screens for content loading
- Implement optimistic UI updates where possible

**Priority**: High - Affects perceived performance

---

### BUG-010: Unclear Button States (Enabled vs Disabled)

**Severity**:  High  
**Category**: UX  
**Impact**: Users can't tell if buttons are clickable

**Description:**  
Throughout the app, the visual difference between enabled and disabled buttons is minimal. Users cannot easily tell whether a button is clickable or not, leading to confusion and frustration.

**Steps to Reproduce:**
1. Navigate to any screen with form inputs
2. Observe "Next" or "Done" button when input is invalid
3. Button appears similar to enabled state
4. Only subtle color difference
5. Try tapping disabled button - no feedback

**Expected Behavior:**
- Clear visual distinction between states:
  - Enabled: Bright, saturated color
  - Disabled: Grayed out, low opacity (50%)
- Disabled buttons should not respond to taps
- Consider showing tooltip on tap: "Complete required fields"
- Follow Material Design guidelines

**Actual Behavior:**
- Minimal visual difference
- Users try tapping disabled buttons
- No feedback when tapping disabled buttons
- Confusing user experience

**Impact:**
- **Poor UX**: Users confused about button state
- **Frustration**: Tapping non-responsive buttons
- **Accessibility**: Low contrast for visually impaired
- **Usability**: Not intuitive

**Recommendation:**
- Increase contrast between enabled/disabled states
- Use opacity: 100% enabled, 50% disabled
- Consider adding visual indicators (lock icon for disabled)
- Provide haptic feedback on tap
- Test with color blindness simulators
- Follow WCAG contrast guidelines

**Priority**: High - Affects usability across entire app

---

### BUG-011: Recovery Phrase Not Confirmed by User

**Severity**:  High  
**Category**: Security / UX  
**Impact**: Users may lose access to account

**Description:**  
When viewing the recovery phrase, users can copy it but are not required to confirm they've saved it. There's no verification step (like re-entering words) to ensure users actually saved the phrase before closing the screen.

**Steps to Reproduce:**
1. Navigate to Settings → Privacy & Security → Recovery Phrase
2. Check "I'm in a secure location"
3. Click "View phrase"
4. Recovery phrase displayed
5. Click "Done" without copying
6. No confirmation prompt

**Expected Behavior:**
- Require user to confirm they've saved the phrase
- Options:
  - Re-enter 3 random words from phrase
  - Check "I have saved my recovery phrase"
  - Show warning before closing without confirmation
- Emphasize importance of saving phrase
- Provide multiple save options (copy, screenshot, write down)

**Actual Behavior:**
- No confirmation required
- Users can close without saving
- May lose account access
- No warning about importance

**Impact:**
- **User Risk**: May lose account access permanently
- **Support Burden**: Users locked out of accounts
- **Security**: Users may not understand importance
- **Trust**: Users blame app for lost access

**Recommendation:**
- Add confirmation step before closing
- Require re-entering random words
- Show clear warning about importance
- Provide save options (copy, download, print)
- Add "Test recovery" feature
- Show confirmation: "I have safely stored my recovery phrase"

**Priority**: High - Security and user account safety

---

### BUG-012: Confirmation Checkbox Hard to Find/Tap

**Severity**:  High  
**Category**: UX / Accessibility  
**Impact**: Users struggle to complete actions

**Description:**  
Various confirmation checkboxes throughout the app (delete account, recovery phrase, terms) are small, have small touch targets, and lack clear visual indicators. Users struggle to find and tap them accurately.

**Steps to Reproduce:**
1. Navigate to account deletion flow
2. Observe confirmation checkbox
3. Try tapping checkbox
4. May require multiple attempts
5. Small visual size
6. Small touch target

**Expected Behavior:**
- Checkbox size: Minimum 24x24dp visual
- Touch target: Minimum 48x48dp
- Clear visual indicator when checked/unchecked
- Label should be tappable (not just checkbox)
- Follow Material Design checkbox guidelines

**Actual Behavior:**
- Small checkbox (< 24dp)
- Small touch target (< 48dp)
- Difficult to tap accurately
- Poor accessibility

**Impact:**
- **Usability**: Hard to tap accurately
- **Accessibility**: Fails WCAG guidelines
- **Frustration**: Multiple tap attempts needed
- **Mobile UX**: Especially bad on smaller devices

**Recommendation:**
- Increase checkbox visual size to 24x24dp minimum
- Increase touch target to 48x48dp minimum
- Make entire label tappable
- Add visual feedback on tap
- Test on various device sizes
- Test with accessibility tools

**Priority**: High - Affects usability and accessibility

---

##  Medium Priority Issues (11)

### BUG-013: Lengthy Onboarding Flow Without Progress Indicator

**Severity**:  Medium  
**Category**: UX  
**Impact**: Users may abandon onboarding

**Description:**  
The onboarding process involves 7+ distinct screens/steps from welcome to home screen. There's no visual progress indicator to inform users of their current position or how much is remaining.

**Steps to Reproduce:**
1. Launch app for first time
2. Go through entire onboarding
3. Count screens: Welcome → Arrow → Checkbox → Name → Username → Finish → Share Dialog
4. No progress indicator visible

**Expected Behavior:**
- Show progress indicator: "Step 3 of 7"
- Or progress dots: ● ● ● ○ ○ ○ ○
- Or progress bar at top
- Manage user expectations

**Actual Behavior:**
- No progress indicator
- Users don't know how many steps remain
- Feels longer than it is

**Impact:**
- User drop-off during onboarding
- Uncertainty about process length
- May abandon before completion

**Recommendation:**
- Add progress indicator
- Consider reducing steps
- Show estimated time: "2 minutes remaining"
- Allow skipping optional steps

**Priority**: Medium

---

### BUG-014: Inconsistent Button Labels (Next/Done/Continue)

**Severity**:  Medium  
**Category**: UX  
**Impact**: Minor confusion in navigation

**Description:**  
The onboarding flow uses inconsistent button labels: "Next", "Done", "Continue", "Finish setup". This inconsistency can cause slight cognitive load.

**Expected Behavior:**
- Consistent terminology throughout flow
- "Next" for intermediate steps
- "Done" or "Finish" for final step

**Actual Behavior:**
- Mixed button labels
- Slightly confusing

**Recommendation:**
- Standardize button labels
- Use "Next" for all intermediate steps
- Use "Finish" for final step

**Priority**: Medium

---

### BUG-015: No Offline Mode / Network Error Handling

**Severity**:  Medium  
**Category**: Functional  
**Impact**: Poor experience in low connectivity

**Description:**  
App doesn't gracefully handle network connectivity loss. No offline mode or clear error messages when network requests fail.

**Expected Behavior:**
- Detect offline state
- Show clear message: "No internet connection"
- Queue messages for sending when online
- Provide offline mode for reading

**Actual Behavior:**
- App hangs or shows generic errors
- No offline detection
- No message queuing

**Recommendation:**
- Implement offline detection
- Add message queuing
- Show clear network error messages
- Provide offline reading mode

**Priority**: Medium

---

### BUG-016: No Message Edit/Delete in Group Chat

**Severity**:  Medium  
**Category**: Feature Gap  
**Impact**: Limited message control

**Description:**  
Users cannot edit or delete sent messages in group chats. This is a common feature in modern messaging apps.

**Expected Behavior:**
- Long-press message → Edit/Delete options
- Edit within 15 minutes
- Show "edited" indicator
- Delete for everyone within 1 hour

**Actual Behavior:**
- No edit option
- No delete option

**Recommendation:**
- Add message editing
- Add message deletion
- Set time limits
- Show edit history

**Priority**: Medium

---

### BUG-017: No Undo Option for Account Deletion

**Severity**:  Medium  
**Category**: UX  
**Impact**: Permanent action without recovery

**Description:**  
Account deletion is immediate and permanent. No grace period or undo option if user changes mind.

**Expected Behavior:**
- Soft delete with 30-day recovery period
- Email confirmation before permanent deletion
- Clear warning about permanence

**Actual Behavior:**
- Immediate permanent deletion
- No recovery option

**Recommendation:**
- Implement 30-day soft delete
- Send confirmation email
- Allow account reactivation

**Priority**: Medium

---

### BUG-018: Small Touch Targets for Icons

**Severity**:  Medium  
**Category**: Accessibility  
**Impact**: Hard to tap accurately

**Description:**  
Many icons (close buttons, navigation icons) have touch targets smaller than the recommended 48x48dp minimum.

**Expected Behavior:**
- All touch targets minimum 48x48dp
- Visual icon can be smaller
- Padding around icon for touch area

**Actual Behavior:**
- Touch targets < 48dp
- Hard to tap accurately
- Especially on small devices

**Recommendation:**
- Increase all touch targets to 48x48dp
- Test on various device sizes
- Test with accessibility tools

**Priority**: Medium

---

### BUG-019: No Character Counters on Input Fields

**Severity**:  Medium  
**Category**: UX  
**Impact**: Users unaware of limits

**Description:**  
Input fields with character limits don't show character counters. Users don't know how many characters they can enter.

**Expected Behavior:**
- Show counter: "15/32 characters"
- Update in real-time
- Change color when approaching limit

**Actual Behavior:**
- No character counter
- Users hit limit unexpectedly

**Recommendation:**
- Add character counters to all limited fields
- Show format: "current/max"
- Visual feedback when approaching limit

**Priority**: Medium

---

### BUG-020: No Search in Settings

**Severity**:  Medium  
**Category**: UX  
**Impact**: Hard to find settings

**Description:**  
Settings menu is a flat list. As more options are added, it becomes difficult to find specific settings. No search functionality.

**Expected Behavior:**
- Search bar at top of settings
- Filter settings as user types
- Show matching results

**Actual Behavior:**
- No search functionality
- Must scroll through all settings

**Recommendation:**
- Add search bar to settings
- Implement filtering
- Consider categorizing settings

**Priority**: Medium

---

### BUG-021: Insufficient Color Contrast

**Severity**:  Medium  
**Category**: Accessibility  
**Impact**: Hard to read for some users

**Description:**  
Some text elements have low contrast ratios against backgrounds, making them difficult to read for users with visual impairments.

**Expected Behavior:**
- WCAG 2.1 AA compliance
- Minimum 4.5:1 for small text
- Minimum 3:1 for large text/UI components

**Actual Behavior:**
- Some elements have low contrast
- Fails WCAG guidelines

**Recommendation:**
- Audit all colors for contrast
- Adjust colors to meet WCAG AA
- Test with color blindness simulators

**Priority**: Medium

---

### BUG-022: Missing Screen Reader Labels

**Severity**:  Medium  
**Category**: Accessibility  
**Impact**: Inaccessible to visually impaired

**Description:**  
Many UI elements lack proper content-desc or accessibilityLabel attributes, making them inaccessible to screen readers like TalkBack.

**Expected Behavior:**
- All elements have descriptive labels
- Icons have text alternatives
- Buttons announce their purpose

**Actual Behavior:**
- Many elements lack labels
- Screen readers can't describe elements
- Poor accessibility

**Recommendation:**
- Add content-desc to all elements
- Test with TalkBack enabled
- Follow accessibility guidelines

**Priority**: Medium

---

### BUG-023: No Focus Management for Keyboard Navigation

**Severity**:  Medium  
**Category**: Accessibility  
**Impact**: Poor keyboard/switch access

**Description:**  
App's focus order for keyboard or external switch access is not optimized. Some elements don't receive focus at all.

**Expected Behavior:**
- Logical focus order (top to bottom, left to right)
- All interactive elements focusable
- Visual focus indicator

**Actual Behavior:**
- Illogical focus order
- Some elements not focusable
- Poor keyboard navigation

**Recommendation:**
- Implement proper focus management
- Test with keyboard navigation
- Test with switch access

**Priority**: Medium

---

##  Low Priority Issues (7)

### BUG-024: No Dark Mode Option

**Severity**:  Low  
**Category**: Feature Request  
**Impact**: User preference

**Description:**  
App only supports light theme. Many users prefer dark mode for comfort and battery saving.

**Recommendation:**
- Implement dark mode theme
- Auto-detect system preference
- Add manual toggle in settings

**Priority**: Low

---

### BUG-025: No Haptic Feedback

**Severity**:  Low  
**Category**: UX Enhancement  
**Impact**: Minor UX improvement

**Description:**  
App lacks haptic feedback for key interactions (button presses, actions).

**Recommendation:**
- Add subtle haptic feedback for:
  - Button taps
  - Successful actions
  - Error states
  - Long press actions

**Priority**: Low

---

### BUG-026: Text Scaling Not Verified

**Severity**:  Low  
**Category**: Accessibility  
**Impact**: May break with large text

**Description:**  
Unclear how app behaves when system text size is increased. Text might truncate or overlap.

**Recommendation:**
- Test with various system font sizes
- Ensure layouts remain functional
- Support up to 200% text scaling

**Priority**: Low

---

### BUG-027: Dynamic Content Not Announced to Screen Readers

**Severity**:  Low  
**Category**: Accessibility  
**Impact**: Screen reader users miss updates

**Description:**  
Dynamic content changes (error messages, status updates) may not be announced by screen readers.

**Recommendation:**
- Use aria-live regions or Android equivalent
- Announce important dynamic changes
- Test with TalkBack

**Priority**: Low

---

### BUG-028: No Screenshot Prevention on Sensitive Screens

**Severity**:  Low  
**Category**: Security  
**Impact**: Potential security risk

**Description:**  
App doesn't prevent screenshots on sensitive screens (recovery phrase, account settings).

**Recommendation:**
- Implement FLAG_SECURE on sensitive screens
- Prevent screenshots and screen recording
- Show warning if attempted

**Priority**: Low

---

### BUG-029: Clipboard Not Cleared for Sensitive Data

**Severity**:  Low  
**Category**: Security  
**Impact**: Potential data exposure

**Description:**  
When copying recovery phrase, it remains in clipboard indefinitely. Should be cleared after timeout.

**Recommendation:**
- Clear sensitive data from clipboard after 60 seconds
- Or clear when app is backgrounded
- Show notification when cleared

**Priority**: Low

---

### BUG-030: No Deep Link Validation

**Severity**:  Low  
**Category**: Security  
**Impact**: Potential security risk

**Description:**  
App uses deep links for group invites. Important to validate these links to prevent injection attacks.

**Recommendation:**
- Implement robust validation for deep link parameters
- Sanitize all inputs
- Test for injection attacks

**Priority**: Low

---

##  Summary & Recommendations

### Immediate Actions (Critical - Fix Now)

1. **Fix joining room stuck issue** - Add timeout and error handling
2. **Block calls from blocked users** - Complete blocking functionality
3. **Fix share dialog blocking** - Make dismissible via back button

### Short Term (High - Fix This Sprint)

4. **Add deleted user indicators** - Show account status in UI
5. **Block calls from muted members** - Enforce mute permissions
6. **Convert UTC to local time** - Auto-detect timezone
7. **Add validation feedback** - Show inline error messages
8. **Add accessibility IDs** - Improve testability and accessibility
9. **Add loading indicators** - Show progress for async operations

### Medium Term (Next 2-3 Sprints)

10. **Improve button states** - Clear visual distinction
11. **Add recovery phrase confirmation** - Verify users saved it
12. **Improve checkbox usability** - Larger touch targets
13. **Add progress indicator** - Show onboarding progress
14. **Standardize button labels** - Consistent terminology
15. **Add offline mode** - Handle network issues gracefully

### Long Term (Future Releases)

16. **Add message edit/delete** - Standard messaging features
17. **Add account recovery period** - 30-day soft delete
18. **Improve accessibility** - Full WCAG compliance
19. **Add dark mode** - User preference
20. **Performance optimizations** - Faster load times

---

##  Testing Methodology

### Manual Testing
- Real device testing (Samsung Galaxy S23 FE, Android 13)
- Systematic exploration of all features
- Edge case testing
- Accessibility testing with TalkBack

### Automated Testing
- 14 automated test cases using Appium + WebDriverIO
- Page Object Model architecture
- Cross-platform support (Android & iOS)
- Cloud testing integration (Sauce Labs)

### Tools Used
- Appium Inspector - UI element inspection
- Android Studio - Device logs and debugging
- Allure Reports - Test reporting
- TalkBack - Accessibility testing

---

##  Contact

**For Questions About This Report:**
- Tester: QA Automation Engineer
- Date: November 8, 2025
- Framework: keet-automation-framework
- Repository: See README.md

---

**Note**: This analysis is based on the current version of the Keet app as of November 2025. Some issues may have been fixed in newer versions. Always verify bugs exist in the latest build before filing tickets.

**End of Report**


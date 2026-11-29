# RESTAURANT RESERVATION SYSTEM

# QUALITY ASSURANCE TESTING

## 1. Purpose

To confirm that the reservation system works
correctly and meets the project requirements.

## 2. Testing Areas

- Form input testing
- Name validation
- Email validation
- Phone validation
- Date validation
- Time validation
- Guest number validation
- Form submission
- Error messages
- Mobile responsiveness
- Cross-browser compatibility

## 3. Test Cases

| ID   | Test                   | Expected Result        |
| ---- | ---------------------- | ---------------------- |
| TC01 | Empty name             | Error displayed        |
| TC02 | Name with numbers      | Error displayed        |
| TC03 | Valid name             | Accepted               |
| TC04 | Invalid email          | Error displayed        |
| TC05 | Valid email            | Accepted               |
| TC06 | Invalid phone          | Error displayed        |
| TC07 | Valid phone            | Accepted               |
| TC08 | Past date              | Error displayed        |
| TC09 | Today's date           | Accepted               |
| TC10 | Time before opening    | Error displayed        |
| TC11 | Time after closing     | Error displayed        |
| TC12 | Valid time             | Accepted               |
| TC13 | Zero guests            | Error displayed        |
| TC14 | Eleven guests          | Error displayed        |
| TC15 | Decimal guests         | Error displayed        |
| TC16 | Four guests            | Accepted               |
| TC17 | Blank special requests | Accepted               |
| TC18 | All valid fields       | Confirmation displayed |

## 4. Browser Testing

Test the system using:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## 5. Mobile Testing

Check:

- Form fits mobile screen
- Input fields are visible
- Buttons are accessible
- Error messages are readable
- No horizontal scrolling is caused by the form

## 6. Bug Reporting

| Bug ID | Description    | Severity | Status |
| ------ | -------------- | -------- | ------ |
| BUG001 | To be recorded | Medium   | Open   |

## 7. Final Testing Result

Record the actual results after testing.

Do not mark a test as passed until it has
been performed successfully.

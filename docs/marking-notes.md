# COMP1004 Retake
## Lighthouse 100% Accessibility Screenshots (Desktop)
#### Lighthouse 100% Accessibility (index.html) - Desktop
![Lighthouse 100% Accessibility Achieved for index - desktop](/Screenshots/index-desktop.png)

#### Lighthouse 100% Accessibility (vehicle-search.html) - Desktop
![Lighthouse 100% Accessibility Achieved for vehicle-search - desktop](/Screenshots/vehicle-desktop.png)

#### Lighthouse 100% Accessibility (add-vehicle.html) - Desktop
![Lighthouse 100% Accessibility Achieved for add-vehicle - desktop](/Screenshots/addVehicle-desktop.png)


## Lighthouse 100% Accessibility Screenshots (Mobile)
#### Lighthouse 100% Accessibility (index.html) - Mobile
![Lighthouse 100% Accessibility Achieved for index - desktop](/Screenshots/index-mobile.png)

#### Lighthouse 100% Accessibility (vehicle-search.html) - Mobile
![Lighthouse 100% Accessibility Achieved for vehicle-search - desktop](/Screenshots/vehicle-mobile.png)

#### Lighthouse 100% Accessibility (add-vehicle.html) - Mobile
![Lighthouse 100% Accessibility Achieved for add-vehicle - desktop](/Screenshots/addVehicle-mobile.png)


## Playwright tests for add vehicle page
  *All tests in this playwright spec passes and no fails have been recorded*
- [line 20+] People search - nav link: tests that the 'People search' link works
- [line 30+] Vehicle search - nav link: tests that the 'Vehicle search' link works
- [line 39+] Add vehicle - nav link: tests that the 'Add vehicle' link works
- [line 59+]Required input fields and button(s) on load: tests that all the input fields and button(s) on load works relating to form and check owner button exists and is initially disabled
- [line 65+] Results container exists: tests that result container for result information exists
- [line 72+] Results message container exists: tests that the different resutl messages for owner and vehicle exists
- [line 81+] "Check owner" become available once filled and loads result: test that the button for checking owner becomes enabled once input has been filled
- [line 101+] Search shows match for exact match: tests that an exact match when typed appears as a result
- [line 115+] Search shows match for partial match: tests whether partial name for a match appears as in results
- [line 130+] Search shows match for case sensitive match: tests that the search is case insensitive
- [line 143+] Search shows match for multiple match to common name: tests whether mulitiple results with common name appears
- [line 157+] All required information is displayed: tests whether when a search is done correct information appears (PersonID, Name, Address, License number, Date of birth, Expiry date)
- [line 186+] Correct select count buttons (1 count): tests that there is only 1 'Select owner' button for each person (1 person result)
- [line 200+] Correct select count buttons (5 count): tests that there is only 1 'Select owner' button for each person (5 person result)
- [line 213+] New owner button appears after owner search (when owner exists in database): tests whether option for 'New owner' button appears even when there is positive search match
- [line 226+] New owner button appears after owner search (when owner does not exists in database): tests whether option for 'New owner' button appears when there is a negative search match
- [line 239+] Selecting an owner populates owner fields correctly: test whether owner inputs in add vehicle form are correctly populated
- [line 259+] Selected owner input fields are disabled: tests whether owner inputs in add vehicle form are disabled
- [line 278+] Add vehicle button becomes available after selected owner: test whether 'Add vehicle' button is available after owner has been selected
- [line 293+] Adds new vehicle to existing owner: tests whether adding vehicle to an existsing owner works
- [line 313+] Success message after adding new vehicle to existing owner: tests whether a 'Success' message appears after adding new vehicle
- [line 338+] "New owner" button opens new form correctly: tests whether 'New owner' button becomes available after a search is done
- [line 360+] Vehicle fields hidden for new owner form: test whether vehicle input fields are hidden after new owner form is loaded/'New owner' button is pressed
- [line 381+] Adding new owner: test whether adding new owner works
- [line 403+] Success messge after adding new owner: test 'Success' message after adding new owner
- [line 429+] Owner fields become disabled after adding the new owner: tests that owner fields become disabled after adding new owner and new vehicle form is loaded
- [line 458+] Vehicle fields appear after adding new owner: tests whether correct vehicle fields appears after adding new owner
- [line 487+] Successful vehicle insert after creating new owner: test whether adding new vehicle works after adding new owner
- [line 516+] Empty owner does not run query: tests that an empty owner field at the start does not run any query
- [line 526+] Add owner fails when owner fields are empty: tests that adding new owner fails if a field(s) are empty
- [line 540+] Duplicate owner insertion prevention: tests whether you can add multiple owners with exact same details
- [line 563+] Duplicate owner insertion message: tests whether you get a message after trying to add duplicate owner details
- [line 586+] Duplicate vehicle insertion: test whether you can add mutiple vehicle with exact same details
- [line 611+] Adding vehicle fails when registration is empty with correct error style on border: test whether adding vehicle fails if registration is empty in addition to its respective border and whether an 'Error' message appears or not
- [line 635+] Adding vehicle fails when make is empty with correct error style on border: test whether adding vehicle fails if registration is empty in addition to its respective border and whether an 'Error' message appears or not
- [line 659+] Adding vehicle fails when model is empty with correct error style on border: test whether adding vehicle fails if registration is empty in addition to its respective border and whether an 'Error' message appears or not
- [line 683+] Adding vehicle fails when colour is empty with correct error style on border: test whether adding vehicle fails if registration is empty in addition to its respective border and whether an 'Error' message appears or not
- [line 707] Newly added owner appears in People search: test whether new owner is actually is added to the database by searching the owner in 'People search' page (index.html)
- [line 743+] Newly added vehicle appears in Vehicle search: test whether new vehicle actually is added to the database by searching the vehicle in 'Vehicle search' page (vehicle-search.html)
- [line 776] Reset button restores database to original values: test whether 'Reset' button actually restors all values to original values

## Responsive layout for under 500px

![People 1](/Screenshots/under-500px/people1.png)
![People 2](/Screenshots/under-500px/people2.png)
![People 3](/Screenshots/under-500px/people3.png)
![People 4](/Screenshots/under-500px/people4.png)
![Vehicle 1](/Screenshots/under-500px/vehicle1.png)
![Vehicle 2](/Screenshots/under-500px/vehicle2.png)
![Vehicle 3](/Screenshots/under-500px/vehicle3.png)
![Vehicle 4](/Screenshots/under-500px/vehicle4.png)
![Add vehicle 1](/Screenshots/under-500px/addvehicle1.png)
![Add vehicle 2](/Screenshots/under-500px/addvehicle2.png)
![Add vehicle 3](/Screenshots/under-500px/addvehicle3.png)
![Add vehicle 4](/Screenshots/under-500px/addvehicle4.png)
![Add vehicle 5](/Screenshots/under-500px/addvehicle5.png)
![Add vehicle 6](/Screenshots/under-500px/addvehicle6.png)
![Add vehicle 7](/Screenshots/under-500px/addvehicle7.png)
![Add vehicle 8](/Screenshots/under-500px/addvehicle8.png)
![Add vehicle 9](/Screenshots/under-500px/addvehicle9.png)

### Responsive layout for under 500px for mobile [style.css 399-470]:
- [style.css 401-418] Navigation links are stacked vertically
- [style.css 430-434] sidebar moves below main content
- [style.css 420-428] Form and result divs are resized
- [style.css 436-443] Input fields in forms are all stacked vertically and resized
- [style.css 453-470 - vehicle.js 65-70 people.js 25-31] Results rows are adjusted so they are more presentable on a smaller sceren 


## Additional work: Playwright tests for 'People search' page
*All tests in this playwright spec passes and no fails have been recorded*
- [line 20+] People search - nav link: tests that the 'People search' link works
- [line 30+] Vehicle search - nav link: tests that the 'Vehicle search' link works
- [line 39+] Add vehicle - nav link: tests that the 'Add vehicle' link works
- [line 49+] Search by exact name: tests whether searching by exact person name works
- [line 63+] Search by partial name: tests whether searching by partial name works
- [line 77+] Search by case insensitive name: test whether searching by incorrect case for name works
- [line 91+] Search by exact License number: test whether searching by exact license number works
- [line 106+] Search by partial License number: tests whether searching by partial license number works
- [line 121+] Search by case insensitive License number: tests whether search by incorrect case works for
- [line 135+] Search by name - mutiple matches: testing whether searching by a common name would return all matches
- [line 156+] Search by license number - mutiple matches: testing whether searching by common characters in of lincense numebr would return all matches
- [line 177+] Empty fields: testing whether searching with empty fields would return correct error message and error on borders
- [line 191+] Both fields are filled: testing whether using both fields would return correct error message and error on borders
- [line 207+] No result - name: testing whether name not in database would return correct error and display correct message on container
- [line 219+] No result - license: testing whether license not in database would return correct error and display correct message on container

## Additional work: Playwright tests for 'Vehicle search' page
*All tests in this playwright spec passes and no fails have been recorded*
- [line 20+] People search - nav link: tests that the 'People search' link works
- [line 30+] Vehicle search - nav link: tests that the 'Vehicle search' link works
- [line 39+] Add vehicle - nav link: tests that the 'Add vehicle' link works
- [line 49+] Search by exact registration: tests searching by exact registration
- [line 65+] Search by partial registration: tests searching by partial registration
- [line 80+] Search by case insensitve registration: tests searching by case insensitve registration
- [line 98+] Message after successful search: test if success message comes after a successful search
- [line 107+] Empty search: test if error message and border appears in empty search
- [line 117+] No results search: tests whether search with no matching results yields correct message
- [line 125+] Search with Unknown owner: tests whether whether an unknown owner or unknown license number is flagged

## All playwright tests yield 100% score and no issue has been found

## Additional work done
##### People HTML (index.html)
- Added metadata (accessibility)                                              [lines 1-18]
  - Content language (which language page is in)
  - Viewport (make page responsive to different scales)
  - Description (description for search engines)
  - Author
- Added alt text (screen reader/incase img fails to load - accessibility)     [line 44]
- `aria-live = "polite"` (message for screen readers)                         [line 63]
- `aria-label` (improved screen reader accessability to buttons and nav bar)  [lines 26,35,61]
- Added a customised structured result-table for people search                [lines 68-87]
- Detailed Footer                                                             [lines 94-107]
  - AutoTrack Description
  - Copyright
- Added Icon to the page                                                      [line 13]

##### Vehicle search HTML (vehicle-search.html)
- Added metadata (accessibility)                                               [lines 1-18]
  - Content language (which language page is in)
  - Viewport (make page responsive to different scales)
  - Description (description for search engines)
  - Author
- Added alt text (screen reader/incase img fails to load - accessibility)      [line 43]
- `aria-live = "polite"` (message for screen readers)                          [line 61]
- `aria-label` (improved screen reader accessability to buttons and nav bar)   [line 26,35,58]
- Added a customised structured result-table for vehicle search                [lines 68-87]
- Detailed Footer                                                              [line 90-105]
  - AutoTrack Description
  - Copyright
- - Added Icon to the page                                                     [line 13]
 
##### Add a vehicle HTML (add-vehicle.html)
- Added metadata (accessibility)                                               [lines 1-18]
  - Content language (which language page is in)
  - Viewport (make page responsive to different scales)
  - Description (description for search engines)
  - Author
- Added alt text (screen reader/incase img fails to load - accessibility)      [line 43]
- `aria-live = "polite"` (message for screen readers)                          [lines 129-130]
- `aria-label` (improved screen reader accessability to buttons and nav bar)   [lines 26,35,117-126]
- Detailed Footer                                                              [lines 139-154]
  - AutoTrack Description
  - Copyright
- - Added Icon to the page                                                     [line 13]
##### Style sheet (style.css)
- `.disabled-field` (class for disabled input instead of inline style - visually disabled)    [line 351]
- hover effects for buttons and links to improve user interaction                             [lines 22-27]
- Focus outlines on input fields when clicked                                                 [lines 16-20]
- Added zebra-striping for result rows (ease of readability)                                  [lines 292-294]
- Scrollable result containers                                                                [lines 256-263]
- Visual styling of pages: forms, tables, sidebar, main, buttons.. etc  
- Grid based result rows                                                                      [lines 213 +]

##### People Javascript (people.js)
- Added validation in form of text and border color (fields when empty and both filled)       [lines 79-97]
- Added success/error messages                                                                [lines 35-59]
- Added focus on input fields and at page load                                                [line 121-123]
- 
##### Vehicle search (vehicle.js)
- Added validation in form of text and border color (fields when empty)                       [lines 8-15]
- Added success/error messages                                                                [lines 37-54]
- Added focus on input fields and at page load                                                [lines 112-114]
- Vehicle partial registration and case insensitive matching                                  [line 30]
- Added labels when owner or license number is unknown                                        [lines 85-90]
- 
##### Add a vehicle (addVehicle.js)
- Added validation in form of text and border color (fields when empty)                       [lines 139-140,257-258]
- Added success/error messages                                                                [lines 316-317,179-180]
- Added focus on input fields and at page load and form start                                 [lines 359-361,62,219]
- Disabled "Check owner" button functionally until input field contains text                  [lines 369-373]
- Added owner detection before inserting into database                                        [lines 276-295]
- Added input field border highlighting for errors                                            [lines 121-138,154,227-255,286-290]
- Owner inputs to be disabled after selection or after creating new owner                     [lines 84-106,321-337]
- Automatic pre-filling of input fields when selection made                                   [lines 63,84-106,116-119,217]
- Hiding/showing input fields, buttons, labels to create a stuctured and clear form           [lines 6,66-79,191-213,314,340-350]
- Table clearing for preventing duplicate result load (without reloading page)                [lines 24,82,218]

##### supabase table handeling (supabase.js)
- Automatic page refresh after table has been reset `location.reload()`                       [line 13]
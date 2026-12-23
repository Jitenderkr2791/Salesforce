# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC_Opportunity_Creation.spec.js >> Salesforce Opportunity Tests >> Step 5 - create new Opportunity via Standard Process
- Location: tests/TC_Opportunity_Creation.spec.js:86:5

# Error details

```
Error:  "New" not found in header
```

# Page snapshot

```yaml
- generic [active]:
  - generic [ref=f5e2]:
    - generic [ref=f5e3]:
      - link "Skip to Navigation" [ref=f5e4] [cursor=pointer]:
        - /url: javascript:void(0);
      - link "Skip to Main Content" [ref=f5e5] [cursor=pointer]:
        - /url: javascript:void(0);
      - generic [ref=f5e9]:
        - generic [ref=f5e13]:
          - button "Toggle Panel" [ref=f5e17] [cursor=pointer]:
            - generic [ref=f5e24]: Menu
          - generic [ref=f5e1319]: Developer Edition
        - button "Sandbox options" [ref=f5e33] [cursor=pointer]
      - generic [ref=f5e39]:
        - button "Search" [ref=f5e44]: Search...
        - navigation "Global Header" [ref=f5e49]:
          - list [ref=f5e52]:
            - listitem [ref=f5e53]:
              - group [ref=f5e54]:
                - button "Add favorite" [ref=f5e56] [cursor=pointer]:
                  - generic [ref=f5e57]:
                    - tooltip "Add favorite"
                - button [ref=f5e65] [cursor=pointer]:
                  - generic [ref=f5e66]:
                    - tooltip "Favorites list"
            - listitem [ref=f5e73]:
              - button "Global Actions" [ref=f5e75]
            - listitem [ref=f5e82]:
              - button [ref=f5e85] [cursor=pointer]:
                - generic [ref=f5e86]:
                  - tooltip "Salesforce Help"
            - listitem [ref=f5e93]:
              - button [ref=f5e99] [cursor=pointer]:
                - generic [ref=f5e100]:
                  - tooltip "Setup"
            - listitem [ref=f5e107]:
              - button [ref=f5e110] [cursor=pointer]:
                - generic [ref=f5e111]:
                  - tooltip "Notifications"
            - listitem [ref=f5e120]:
              - button [ref=f5e123] [cursor=pointer]:
                - generic [ref=f5e124]:
                  - tooltip "View profile"
    - generic [ref=f5e128]:
      - generic [ref=f5e131]:
        - generic [ref=f5e133]:
          - navigation "App" [ref=f5e134]:
            - button "App Launcher" [ref=f5e136] [cursor=pointer]
          - heading "Sales" [level=1] [ref=f5e148]
        - navigation "Global" [ref=f5e152]:
          - list [ref=f5e153]:
            - listitem [ref=f5e154]:
              - link "Home" [ref=f5e155] [cursor=pointer]:
                - /url: /lightning/page/home
            - listitem [ref=f5e157] [cursor=pointer]:
              - link "Opportunities" [ref=f5e158]:
                - /url: /lightning/o/Opportunity/home
              - button "Opportunities List" [ref=f5e163]
            - listitem [ref=f5e171]:
              - link "Leads" [ref=f5e172] [cursor=pointer]:
                - /url: /lightning/o/Lead/home
              - button "Leads List" [ref=f5e177] [cursor=pointer]
            - listitem [ref=f5e185]:
              - link "Tasks" [ref=f5e186] [cursor=pointer]:
                - /url: /lightning/o/Task/home
              - button "Tasks List" [ref=f5e191] [cursor=pointer]
            - listitem [ref=f5e199]:
              - link "Files" [ref=f5e200] [cursor=pointer]:
                - /url: /lightning/o/ContentDocument/home
              - button "Files List" [ref=f5e205] [cursor=pointer]
            - listitem [ref=f5e213]:
              - button "Show more navigation items" [ref=f5e215] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e216]: More
            - listitem [ref=f5e224]:
              - button "Edit nav items" [ref=f5e226] [cursor=pointer]
      - main [ref=f5e233]:
        - generic [ref=f5e243]:
          - generic [ref=f5e245]:
            - generic [ref=f5e253]:
              - heading "Opportunities" [level=1] [ref=f5e257]
              - generic [ref=f5e258]:
                - generic [ref=f5e260] [cursor=pointer]:
                  - heading "Opportunities All Opportunities" [level=1] [ref=f5e261]:
                    - generic [ref=f5e262]: Opportunities
                    - generic [ref=f5e263]: All Opportunities
                  - 'button "Select a List View: Opportunities" [ref=f5e266]'
                - button "Pin this list view." [ref=f5e275] [cursor=pointer]
            - generic [ref=f5e281]:
              - paragraph [ref=f5e283]:
                - generic [ref=f5e285]:
                  - status "All Opportunities" [ref=f5e286]: 50+ items • Sorted by Opportunity Name •
                  - text: Updated a few seconds ago
              - generic [ref=f5e292]:
                - generic [ref=f5e293]: Search this list...
                - searchbox "Search this list..." [ref=f5e295]
              - generic [ref=f5e299]:
                - button "List View Controls" [ref=f5e303] [cursor=pointer]
                - button "Select list display" [ref=f5e315] [cursor=pointer]
                - generic [ref=f5e326]:
                  - button "Refresh" [ref=f5e329] [cursor=pointer]
                  - button "Column sort" [ref=f5e337] [cursor=pointer]
                  - button "Edit List" [ref=f5e345] [cursor=pointer]
                  - group [ref=f5e351]:
                    - generic [ref=f5e353]:
                      - button "Charts" [ref=f5e356] [cursor=pointer]
                      - button "Filters" [ref=f5e364] [cursor=pointer]
          - generic [ref=f5e376]:
            - generic: Navigation Mode
            - grid "All Opportunities" [ref=f5e381]:
              - rowgroup:
                - row "Row Number Choose a Row Select 50 items Opportunity Name Account Name Amount Close Date Stage Opportunity Owner Alias Action":
                  - columnheader "Row Number":
                    - generic [ref=f5e384]:
                      - generic "Row Number"
                  - gridcell "Choose a Row Select 50 items":
                    - generic [ref=f5e385]:
                      - generic [ref=f5e386]: Choose a Row
                      - generic [ref=f5e388]:
                        - checkbox "Select 50 items" [ref=f5e389] [cursor=pointer]
                        - generic [ref=f5e390] [cursor=pointer]: Select 50 items
                  - columnheader "Opportunity Name":
                    - generic [ref=f5e394]:
                      - 'button "Sort by: Opportunity Name" [ref=f5e395] [cursor=pointer]':
                        - generic [ref=f5e396]: "Sort by:"
                        - generic "Opportunity Name" [ref=f5e397]
                      - generic [ref=f5e402]: Sorted Ascending
                      - button "Show Opportunity Name column actions" [ref=f5e404] [cursor=pointer]
                      - slider "Opportunity Name column width" [ref=f5e410]: "116"
                  - columnheader "Account Name":
                    - generic [ref=f5e414]:
                      - 'button "Sort by: Account Name" [ref=f5e415] [cursor=pointer]':
                        - generic [ref=f5e416]: "Sort by:"
                        - generic "Account Name" [ref=f5e417]
                      - generic [ref=f5e418]: "Sorted: None"
                      - button "Show Account Name column actions" [ref=f5e420] [cursor=pointer]
                      - slider "Account Name column width" [ref=f5e426]: "101"
                  - columnheader "Amount":
                    - generic [ref=f5e430]:
                      - 'button "Sort by: Amount" [ref=f5e431] [cursor=pointer]':
                        - generic [ref=f5e432]: "Sort by:"
                        - generic "Amount" [ref=f5e433]
                      - generic [ref=f5e434]: "Sorted: None"
                      - button "Show Amount column actions" [ref=f5e436] [cursor=pointer]
                      - slider "Amount column width" [ref=f5e442]: "79"
                  - columnheader "Close Date":
                    - generic [ref=f5e446]:
                      - 'button "Sort by: Close Date" [ref=f5e447] [cursor=pointer]':
                        - generic [ref=f5e448]: "Sort by:"
                        - generic "Close Date" [ref=f5e449]
                      - generic [ref=f5e450]: "Sorted: None"
                      - button "Show Close Date column actions" [ref=f5e452] [cursor=pointer]
                      - slider "Close Date column width" [ref=f5e458]: "106"
                  - columnheader "Stage":
                    - generic [ref=f5e462]:
                      - 'button "Sort by: Stage" [ref=f5e463] [cursor=pointer]':
                        - generic [ref=f5e464]: "Sort by:"
                        - generic "Stage" [ref=f5e465]
                      - generic [ref=f5e466]: "Sorted: None"
                      - button "Show Stage column actions" [ref=f5e468] [cursor=pointer]
                      - slider "Stage column width" [ref=f5e474]: "157"
                  - columnheader "Opportunity Owner Alias":
                    - generic [ref=f5e478]:
                      - 'button "Sort by: Opportunity Owner Alias" [ref=f5e479] [cursor=pointer]':
                        - generic [ref=f5e480]: "Sort by:"
                        - generic "Opportunity Owner Alias" [ref=f5e481]
                      - generic [ref=f5e482]: "Sorted: None"
                      - button "Show Opportunity Owner Alias column actions" [ref=f5e484] [cursor=pointer]
                      - slider "Opportunity Owner Alias column width" [ref=f5e490]: "70"
                  - columnheader "Action":
                    - generic [ref=f5e495]:
                      - generic "Action"
              - rowgroup [ref=f5e496]:
                - row [ref=f5e1331]:
                  - gridcell [ref=f5e498]
                  - gridcell "Select Item 1 Choose a Row" [ref=f5e502]:
                    - generic [ref=f5e503]:
                      - checkbox "Select Item 1 Choose a Row" [ref=f5e504] [cursor=pointer]
                      - generic [ref=f5e505] [cursor=pointer]: Select Item 1
                  - rowheader "Burlington Textiles Weaving Plant Generator Edit Opportunity Name" [ref=f5e1332]:
                    - generic [ref=f5e509]:
                      - link "Burlington Textiles Weaving Plant Generator" [ref=f5e515] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrdQAF/view
                      - button "Edit Opportunity Name" [ref=f5e1333] [cursor=pointer]
                  - gridcell [ref=f5e1337]:
                    - generic [ref=f5e518]:
                      - link "Burlington Textiles Corp of America" [ref=f5e523] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9ksQAC/view
                      - button "Edit Account Name" [ref=f5e1338] [cursor=pointer]
                  - gridcell "₹2,35,000.00 Locked Amount" [ref=f5e1342]:
                    - generic [ref=f5e526]:
                      - generic [ref=f5e527]: ₹2,35,000.00
                      - img "Locked Amount" [ref=f5e1343]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1347]:
                    - generic [ref=f5e531]:
                      - generic [ref=f5e532]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1348] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1352]:
                    - generic [ref=f5e535]:
                      - generic [ref=f5e536]: Closed Won
                      - button "Edit Stage" [ref=f5e1353] [cursor=pointer]
                  - gridcell [ref=f5e1357]:
                    - generic [ref=f5e540]:
                      - link "JKuma" [ref=f5e545] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1358]
                  - gridcell [ref=f5e547]:
                    - button "Show Actions" [ref=f5e553] [cursor=pointer]
                - row [ref=f5e1362]:
                  - gridcell [ref=f5e560]
                  - gridcell "Select Item 2 Choose a Row" [ref=f5e1363]:
                    - generic [ref=f5e565]:
                      - checkbox "Select Item 2 Choose a Row" [ref=f5e1364] [cursor=pointer]
                      - generic [ref=f5e567] [cursor=pointer]: Select Item 2
                  - rowheader "Dickenson Mobile Generators Edit Opportunity Name" [ref=f5e1365]:
                    - generic [ref=f5e571]:
                      - link "Dickenson Mobile Generators" [ref=f5e577] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrFQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1366] [cursor=pointer]
                  - gridcell [ref=f5e1370]:
                    - generic [ref=f5e580]:
                      - link "Dickenson plc" [ref=f5e585] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9kuQAC/view
                      - button "Edit Account Name" [ref=f5e1371] [cursor=pointer]
                  - gridcell "₹15,000.00 Locked Amount" [ref=f5e1375]:
                    - generic [ref=f5e588]:
                      - generic [ref=f5e589]: ₹15,000.00
                      - img "Locked Amount" [ref=f5e1376]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1380]:
                    - generic [ref=f5e593]:
                      - generic [ref=f5e594]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1381] [cursor=pointer]
                  - gridcell "Qualification Edit Stage" [ref=f5e1385]:
                    - generic [ref=f5e597]:
                      - generic [ref=f5e598]: Qualification
                      - button "Edit Stage" [ref=f5e1386] [cursor=pointer]
                  - gridcell [ref=f5e1390]:
                    - generic [ref=f5e602]:
                      - link "JKuma" [ref=f5e607] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1391]
                  - gridcell [ref=f5e609]:
                    - button "Show Actions" [ref=f5e615] [cursor=pointer]
                - row [ref=f5e1395]:
                  - gridcell [ref=f5e622]
                  - gridcell "Select Item 3 Choose a Row" [ref=f5e1396]:
                    - generic [ref=f5e627]:
                      - checkbox "Select Item 3 Choose a Row" [ref=f5e1397] [cursor=pointer]
                      - generic [ref=f5e629] [cursor=pointer]: Select Item 3
                  - rowheader "Edge Emergency Generator Edit Opportunity Name" [ref=f5e1398]:
                    - generic [ref=f5e633]:
                      - link "Edge Emergency Generator" [ref=f5e639] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrNQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1399] [cursor=pointer]
                  - gridcell [ref=f5e1403]:
                    - generic [ref=f5e642]:
                      - link "Edge Communications" [ref=f5e647] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9krQAC/view
                      - button "Edit Account Name" [ref=f5e1404] [cursor=pointer]
                  - gridcell "₹75,000.00 Locked Amount" [ref=f5e1408]:
                    - generic [ref=f5e650]:
                      - generic [ref=f5e651]: ₹75,000.00
                      - img "Locked Amount" [ref=f5e1409]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1413]:
                    - generic [ref=f5e655]:
                      - generic [ref=f5e656]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1414] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1418]:
                    - generic [ref=f5e659]:
                      - generic [ref=f5e660]: Closed Won
                      - button "Edit Stage" [ref=f5e1419] [cursor=pointer]
                  - gridcell [ref=f5e1423]:
                    - generic [ref=f5e664]:
                      - link "JKuma" [ref=f5e669] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1424]
                  - gridcell [ref=f5e671]:
                    - button "Show Actions" [ref=f5e677] [cursor=pointer]
                - row [ref=f5e1428]:
                  - gridcell [ref=f5e684]
                  - gridcell "Select Item 4 Choose a Row" [ref=f5e1429]:
                    - generic [ref=f5e689]:
                      - checkbox "Select Item 4 Choose a Row" [ref=f5e1430] [cursor=pointer]
                      - generic [ref=f5e691] [cursor=pointer]: Select Item 4
                  - rowheader "Edge Emergency Generator Edit Opportunity Name" [ref=f5e1431]:
                    - generic [ref=f5e695]:
                      - link "Edge Emergency Generator" [ref=f5e701] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrjQAF/view
                      - button "Edit Opportunity Name" [ref=f5e1432] [cursor=pointer]
                  - gridcell [ref=f5e1436]:
                    - generic [ref=f5e704]:
                      - link "Edge Communications" [ref=f5e709] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9krQAC/view
                      - button "Edit Account Name" [ref=f5e1437] [cursor=pointer]
                  - gridcell "₹35,000.00 Locked Amount" [ref=f5e1441]:
                    - generic [ref=f5e712]:
                      - generic [ref=f5e713]: ₹35,000.00
                      - img "Locked Amount" [ref=f5e1442]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1446]:
                    - generic [ref=f5e717]:
                      - generic [ref=f5e718]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1447] [cursor=pointer]
                  - gridcell "Id. Decision Makers Edit Stage" [ref=f5e1451]:
                    - generic [ref=f5e721]:
                      - generic [ref=f5e722]: Id. Decision Makers
                      - button "Edit Stage" [ref=f5e1452] [cursor=pointer]
                  - gridcell [ref=f5e1456]:
                    - generic [ref=f5e726]:
                      - link "JKuma" [ref=f5e731] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1457]
                  - gridcell [ref=f5e733]:
                    - button "Show Actions" [ref=f5e739] [cursor=pointer]
                - row [ref=f5e1461]:
                  - gridcell [ref=f5e746]
                  - gridcell "Select Item 5 Choose a Row" [ref=f5e1462]:
                    - generic [ref=f5e751]:
                      - checkbox "Select Item 5 Choose a Row" [ref=f5e1463] [cursor=pointer]
                      - generic [ref=f5e753] [cursor=pointer]: Select Item 5
                  - rowheader "Edge Installation Edit Opportunity Name" [ref=f5e1464]:
                    - generic [ref=f5e757]:
                      - link "Edge Installation" [ref=f5e763] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrVQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1465] [cursor=pointer]
                  - gridcell [ref=f5e1469]:
                    - generic [ref=f5e766]:
                      - link "Edge Communications" [ref=f5e771] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9krQAC/view
                      - button "Edit Account Name" [ref=f5e1470] [cursor=pointer]
                  - gridcell "₹50,000.00 Locked Amount" [ref=f5e1474]:
                    - generic [ref=f5e774]:
                      - generic [ref=f5e775]: ₹50,000.00
                      - img "Locked Amount" [ref=f5e1475]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1479]:
                    - generic [ref=f5e779]:
                      - generic [ref=f5e780]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1480] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1484]:
                    - generic [ref=f5e783]:
                      - generic [ref=f5e784]: Closed Won
                      - button "Edit Stage" [ref=f5e1485] [cursor=pointer]
                  - gridcell [ref=f5e1489]:
                    - generic [ref=f5e788]:
                      - link "JKuma" [ref=f5e793] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1490]
                  - gridcell [ref=f5e795]:
                    - button "Show Actions" [ref=f5e801] [cursor=pointer]
                - row [ref=f5e1494]:
                  - gridcell [ref=f5e808]
                  - gridcell "Select Item 6 Choose a Row" [ref=f5e1495]:
                    - generic [ref=f5e813]:
                      - checkbox "Select Item 6 Choose a Row" [ref=f5e1496] [cursor=pointer]
                      - generic [ref=f5e815] [cursor=pointer]: Select Item 6
                  - rowheader "Edge SLA Edit Opportunity Name" [ref=f5e1497]:
                    - generic [ref=f5e819]:
                      - link "Edge SLA" [ref=f5e825] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrWQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1498] [cursor=pointer]
                  - gridcell [ref=f5e1502]:
                    - generic [ref=f5e828]:
                      - link "Edge Communications" [ref=f5e833] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9krQAC/view
                      - button "Edit Account Name" [ref=f5e1503] [cursor=pointer]
                  - gridcell "₹60,000.00 Locked Amount" [ref=f5e1507]:
                    - generic [ref=f5e836]:
                      - generic [ref=f5e837]: ₹60,000.00
                      - img "Locked Amount" [ref=f5e1508]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1512]:
                    - generic [ref=f5e841]:
                      - generic [ref=f5e842]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1513] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1517]:
                    - generic [ref=f5e845]:
                      - generic [ref=f5e846]: Closed Won
                      - button "Edit Stage" [ref=f5e1518] [cursor=pointer]
                  - gridcell [ref=f5e1522]:
                    - generic [ref=f5e850]:
                      - link "JKuma" [ref=f5e855] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1523]
                  - gridcell [ref=f5e857]:
                    - button "Show Actions" [ref=f5e863] [cursor=pointer]
                - row [ref=f5e1527]:
                  - gridcell [ref=f5e870]
                  - gridcell "Select Item 7 Choose a Row" [ref=f5e1528]:
                    - generic [ref=f5e875]:
                      - checkbox "Select Item 7 Choose a Row" [ref=f5e1529] [cursor=pointer]
                      - generic [ref=f5e877] [cursor=pointer]: Select Item 7
                  - rowheader "Express Logistics Portable Truck Generators Edit Opportunity Name" [ref=f5e1530]:
                    - generic [ref=f5e881]:
                      - link "Express Logistics Portable Truck Generators" [ref=f5e887] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrQQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1531] [cursor=pointer]
                  - gridcell [ref=f5e1535]:
                    - generic [ref=f5e890]:
                      - link "Express Logistics and Transport" [ref=f5e895] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9kxQAC/view
                      - button "Edit Account Name" [ref=f5e1536] [cursor=pointer]
                  - gridcell "₹80,000.00 Locked Amount" [ref=f5e1540]:
                    - generic [ref=f5e898]:
                      - generic [ref=f5e899]: ₹80,000.00
                      - img "Locked Amount" [ref=f5e1541]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1545]:
                    - generic [ref=f5e903]:
                      - generic [ref=f5e904]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1546] [cursor=pointer]
                  - gridcell "Value Proposition Edit Stage" [ref=f5e1550]:
                    - generic [ref=f5e907]:
                      - generic [ref=f5e908]: Value Proposition
                      - button "Edit Stage" [ref=f5e1551] [cursor=pointer]
                  - gridcell [ref=f5e1555]:
                    - generic [ref=f5e912]:
                      - link "JKuma" [ref=f5e917] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1556]
                  - gridcell [ref=f5e919]:
                    - button "Show Actions" [ref=f5e925] [cursor=pointer]
                - row [ref=f5e1560]:
                  - gridcell [ref=f5e932]
                  - gridcell "Select Item 8 Choose a Row" [ref=f5e1561]:
                    - generic [ref=f5e937]:
                      - checkbox "Select Item 8 Choose a Row" [ref=f5e1562] [cursor=pointer]
                      - generic [ref=f5e939] [cursor=pointer]: Select Item 8
                  - rowheader "Express Logistics SLA Edit Opportunity Name" [ref=f5e1563]:
                    - generic [ref=f5e943]:
                      - link "Express Logistics SLA" [ref=f5e949] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXraQAF/view
                      - button "Edit Opportunity Name" [ref=f5e1564] [cursor=pointer]
                  - gridcell [ref=f5e1568]:
                    - generic [ref=f5e952]:
                      - link "Express Logistics and Transport" [ref=f5e957] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9kxQAC/view
                      - button "Edit Account Name" [ref=f5e1569] [cursor=pointer]
                  - gridcell "₹1,20,000.00 Locked Amount" [ref=f5e1573]:
                    - generic [ref=f5e960]:
                      - generic [ref=f5e961]: ₹1,20,000.00
                      - img "Locked Amount" [ref=f5e1574]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1578]:
                    - generic [ref=f5e965]:
                      - generic [ref=f5e966]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1579] [cursor=pointer]
                  - gridcell "Perception Analysis Edit Stage" [ref=f5e1583]:
                    - generic [ref=f5e969]:
                      - generic [ref=f5e970]: Perception Analysis
                      - button "Edit Stage" [ref=f5e1584] [cursor=pointer]
                  - gridcell [ref=f5e1588]:
                    - generic [ref=f5e974]:
                      - link "JKuma" [ref=f5e979] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1589]
                  - gridcell [ref=f5e981]:
                    - button "Show Actions" [ref=f5e987] [cursor=pointer]
                - row [ref=f5e1593]:
                  - gridcell [ref=f5e994]
                  - gridcell "Select Item 9 Choose a Row" [ref=f5e1594]:
                    - generic [ref=f5e999]:
                      - checkbox "Select Item 9 Choose a Row" [ref=f5e1595] [cursor=pointer]
                      - generic [ref=f5e1001] [cursor=pointer]: Select Item 9
                  - rowheader "Express Logistics Standby Generator Edit Opportunity Name" [ref=f5e1596]:
                    - generic [ref=f5e1005]:
                      - link "Express Logistics Standby Generator" [ref=f5e1011] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrHQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1597] [cursor=pointer]
                  - gridcell [ref=f5e1601]:
                    - generic [ref=f5e1014]:
                      - link "Express Logistics and Transport" [ref=f5e1019] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9kxQAC/view
                      - button "Edit Account Name" [ref=f5e1602] [cursor=pointer]
                  - gridcell "₹2,20,000.00 Locked Amount" [ref=f5e1606]:
                    - generic [ref=f5e1022]:
                      - generic [ref=f5e1023]: ₹2,20,000.00
                      - img "Locked Amount" [ref=f5e1607]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1611]:
                    - generic [ref=f5e1027]:
                      - generic [ref=f5e1028]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1612] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1616]:
                    - generic [ref=f5e1031]:
                      - generic [ref=f5e1032]: Closed Won
                      - button "Edit Stage" [ref=f5e1617] [cursor=pointer]
                  - gridcell [ref=f5e1621]:
                    - generic [ref=f5e1036]:
                      - link "JKuma" [ref=f5e1041] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1622]
                  - gridcell [ref=f5e1043]:
                    - button "Show Actions" [ref=f5e1049] [cursor=pointer]
                - row [ref=f5e1626]:
                  - gridcell [ref=f5e1056]
                  - gridcell "Select Item 10 Choose a Row" [ref=f5e1627]:
                    - generic [ref=f5e1061]:
                      - checkbox "Select Item 10 Choose a Row" [ref=f5e1628] [cursor=pointer]
                      - generic [ref=f5e1063] [cursor=pointer]: Select Item 10
                  - rowheader "GenePoint Lab Generators Edit Opportunity Name" [ref=f5e1629]:
                    - generic [ref=f5e1067]:
                      - link "GenePoint Lab Generators" [ref=f5e1073] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrRQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1630] [cursor=pointer]
                  - gridcell [ref=f5e1634]:
                    - generic [ref=f5e1076]:
                      - link "GenePoint" [ref=f5e1081] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9l1QAC/view
                      - button "Edit Account Name" [ref=f5e1635] [cursor=pointer]
                  - gridcell "₹60,000.00 Locked Amount" [ref=f5e1639]:
                    - generic [ref=f5e1084]:
                      - generic [ref=f5e1085]: ₹60,000.00
                      - img "Locked Amount" [ref=f5e1640]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1644]:
                    - generic [ref=f5e1089]:
                      - generic [ref=f5e1090]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1645] [cursor=pointer]
                  - gridcell "Id. Decision Makers Edit Stage" [ref=f5e1649]:
                    - generic [ref=f5e1093]:
                      - generic [ref=f5e1094]: Id. Decision Makers
                      - button "Edit Stage" [ref=f5e1650] [cursor=pointer]
                  - gridcell [ref=f5e1654]:
                    - generic [ref=f5e1098]:
                      - link "JKuma" [ref=f5e1103] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1655]
                  - gridcell [ref=f5e1105]:
                    - button "Show Actions" [ref=f5e1111] [cursor=pointer]
                - row [ref=f5e1659]:
                  - gridcell [ref=f5e1118]
                  - gridcell "Select Item 11 Choose a Row" [ref=f5e1660]:
                    - generic [ref=f5e1123]:
                      - checkbox "Select Item 11 Choose a Row" [ref=f5e1661] [cursor=pointer]
                      - generic [ref=f5e1125] [cursor=pointer]: Select Item 11
                  - rowheader "GenePoint SLA Edit Opportunity Name" [ref=f5e1662]:
                    - generic [ref=f5e1129]:
                      - link "GenePoint SLA" [ref=f5e1135] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrSQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1663] [cursor=pointer]
                  - gridcell [ref=f5e1667]:
                    - generic [ref=f5e1138]:
                      - link "GenePoint" [ref=f5e1143] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9l1QAC/view
                      - button "Edit Account Name" [ref=f5e1668] [cursor=pointer]
                  - gridcell "₹30,000.00 Locked Amount" [ref=f5e1672]:
                    - generic [ref=f5e1146]:
                      - generic [ref=f5e1147]: ₹30,000.00
                      - img "Locked Amount" [ref=f5e1673]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1677]:
                    - generic [ref=f5e1151]:
                      - generic [ref=f5e1152]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1678] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1682]:
                    - generic [ref=f5e1155]:
                      - generic [ref=f5e1156]: Closed Won
                      - button "Edit Stage" [ref=f5e1683] [cursor=pointer]
                  - gridcell [ref=f5e1687]:
                    - generic [ref=f5e1160]:
                      - link "JKuma" [ref=f5e1165] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1688]
                  - gridcell [ref=f5e1167]:
                    - button "Show Actions" [ref=f5e1173] [cursor=pointer]
                - row [ref=f5e1692]:
                  - gridcell [ref=f5e1180]
                  - gridcell "Select Item 12 Choose a Row" [ref=f5e1693]:
                    - generic [ref=f5e1185]:
                      - checkbox "Select Item 12 Choose a Row" [ref=f5e1694] [cursor=pointer]
                      - generic [ref=f5e1187] [cursor=pointer]: Select Item 12
                  - rowheader "GenePoint Standby Generator Edit Opportunity Name" [ref=f5e1695]:
                    - generic [ref=f5e1191]:
                      - link "GenePoint Standby Generator" [ref=f5e1197] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrIQAV/view
                      - button "Edit Opportunity Name" [ref=f5e1696] [cursor=pointer]
                  - gridcell [ref=f5e1700]:
                    - generic [ref=f5e1200]:
                      - link "GenePoint" [ref=f5e1205] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9l1QAC/view
                      - button "Edit Account Name" [ref=f5e1701] [cursor=pointer]
                  - gridcell "₹85,000.00 Locked Amount" [ref=f5e1705]:
                    - generic [ref=f5e1208]:
                      - generic [ref=f5e1209]: ₹85,000.00
                      - img "Locked Amount" [ref=f5e1706]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1710]:
                    - generic [ref=f5e1213]:
                      - generic [ref=f5e1214]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1711] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1715]:
                    - generic [ref=f5e1217]:
                      - generic [ref=f5e1218]: Closed Won
                      - button "Edit Stage" [ref=f5e1716] [cursor=pointer]
                  - gridcell [ref=f5e1720]:
                    - generic [ref=f5e1222]:
                      - link "JKuma" [ref=f5e1227] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1721]
                  - gridcell [ref=f5e1229]:
                    - button "Show Actions" [ref=f5e1235] [cursor=pointer]
                - row [ref=f5e1725]:
                  - gridcell [ref=f5e1242]
                  - gridcell "Select Item 13 Choose a Row" [ref=f5e1726]:
                    - generic [ref=f5e1247]:
                      - checkbox "Select Item 13 Choose a Row" [ref=f5e1727] [cursor=pointer]
                      - generic [ref=f5e1249] [cursor=pointer]: Select Item 13
                  - rowheader "Grand Hotels Emergency Generators Edit Opportunity Name" [ref=f5e1728]:
                    - generic [ref=f5e1253]:
                      - link "Grand Hotels Emergency Generators" [ref=f5e1259] [cursor=pointer]:
                        - /url: /lightning/r/006dL00000UuXrhQAF/view
                      - button "Edit Opportunity Name" [ref=f5e1729] [cursor=pointer]
                  - gridcell [ref=f5e1733]:
                    - generic [ref=f5e1262]:
                      - link "Grand Hotels & Resorts Ltd" [ref=f5e1267] [cursor=pointer]:
                        - /url: /lightning/r/001dL00002hL9kvQAC/view
                      - button "Edit Account Name" [ref=f5e1734] [cursor=pointer]
                  - gridcell "₹2,10,000.00 Locked Amount" [ref=f5e1738]:
                    - generic [ref=f5e1270]:
                      - generic [ref=f5e1271]: ₹2,10,000.00
                      - img "Locked Amount" [ref=f5e1739]
                  - gridcell "09/11/2024 Edit Close Date" [ref=f5e1743]:
                    - generic [ref=f5e1275]:
                      - generic [ref=f5e1276]: 09/11/2024
                      - button "Edit Close Date" [ref=f5e1744] [cursor=pointer]
                  - gridcell "Closed Won Edit Stage" [ref=f5e1748]:
                    - generic [ref=f5e1279]:
                      - generic [ref=f5e1280]: Closed Won
                      - button "Edit Stage" [ref=f5e1749] [cursor=pointer]
                  - gridcell [ref=f5e1753]:
                    - generic [ref=f5e1284]:
                      - link "JKuma" [ref=f5e1289] [cursor=pointer]:
                        - /url: /lightning/r/005dL00001uAECDQA4/view
                      - img "Locked Opportunity Owner Alias" [ref=f5e1754]
                  - gridcell [ref=f5e1291]:
                    - button "Show Actions" [ref=f5e1297] [cursor=pointer]
    - generic:
      - contentinfo "Utility Bar":
        - list [ref=f5e1306]:
          - listitem [ref=f5e1307]:
            - button "To Do List" [ref=f5e1310] [cursor=pointer]
  - generic:
    - status
```

# Test source

```ts
  81  |             if (await closeBtn.isVisible())
  82  |             {
  83  |                 await closeBtn.click();
  84  |                 console.log(" Close button clicked");
  85  |                 await expect(toast).toBeHidden({ timeout: 10000 });       // Wait until toast disappears (max 10 sec)
  86  |                 console.log(" Toast closed successfully");
  87  |             }
  88  |             else
  89  |             {
  90  |                 console.log(" Toast close button not visible");
  91  |             }
  92  |     }
  93  | 
  94  |     async printBrowserDetails(mode = 'Unknown') 
  95  |         {
  96  |             const page = this.page;
  97  |             console.log(`\n ===== Browser Details (${mode}) =====`);
  98  |             const viewport = page.viewportSize();                     // Playwright viewport
  99  |             console.log('🖥️ Playwright Viewport:', viewport || 'null (uses window size)');
  100 |             const browserDetails = await page.evaluate(() =>         //Browser window + zoom
  101 |             {
  102 |                 return {
  103 |                     innerWidth: window.innerWidth,
  104 |                     innerHeight: window.innerHeight,
  105 |                     outerWidth: window.outerWidth,
  106 |                     outerHeight: window.outerHeight,
  107 |                     devicePixelRatio: window.devicePixelRatio,
  108 |                     zoom: document.body.style.zoom || '100%'
  109 |                 };
  110 |             });
  111 |             console.log(' Browser Size + Zoom:', browserDetails);
  112 |     }
  113 | 
  114 |     async setZoom(zoomPercent = 100) 
  115 |     {
  116 |         await this.page.evaluate((zoom) => { document.body.style.zoom = zoom + '%'; }, zoomPercent);
  117 |     }
  118 | 
  119 |     async convertDateToDDMMYYYY(date)
  120 |      {    if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) 
  121 |             {  return date;  }
  122 |           if (/^\d{4}-\d{2}-\d{2}$/.test(date))       // Convert YYYY-MM-DD to DD/MM/YYYY
  123 |             {
  124 |                 const [year, month, day] = date.split('-');
  125 |                 return `${day}/${month}/${year}`;
  126 |             }
  127 |         throw new Error(`Invalid date format: ${date}`);
  128 |     }
  129 | 
  130 |     convertDateToSalesforceFormat(date) 
  131 |     {
  132 |         if (/^\d{4}-\d{2}-\d{2}$/.test(date)) 
  133 |             {   return date;    }
  134 |         if (/^\d{2}\/\d{2}\/\d{4}$/.test(date))     // Convert DD/MM/YYYY to YYYY-MM-DD
  135 |             {   
  136 |             const [day, month, year] = date.split('/');
  137 |             return `${year}-${month}-${day}`;
  138 |             }
  139 |         throw new Error(`Invalid date format: ${date}`);
  140 |     }
  141 | 
  142 |     async navigateToObject(objectName) {
  143 |         const objectFilters = { Account: 'AllAccounts', Opportunity: 'AllOpportunities', Contact: 'AllContacts', Resource__c: 'All' };
  144 |         const filterName = objectFilters[objectName];
  145 |         if (!filterName) {
  146 |             throw new Error(`Unsupported Salesforce Object: ${objectName}`);
  147 |         }
  148 |         const baseUrl = this.page.url().split('/lightning/')[0];
  149 |         const url = `${baseUrl}/lightning/o/${objectName}/list?filterName=${filterName}`;
  150 |         await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  151 |         console.log(`Navigated to ${objectName} List View`);
  152 |     }
  153 |  
  154 |     async HeaderActions(value) 
  155 |         {
  156 |             console.log(`\n Searching Header Action: ${value}`);
  157 |             await this.page.waitForLoadState('domcontentloaded');
  158 |             const header = this.page.locator('div.slds-page-header').first();
  159 |             await expect(header).toBeVisible({ timeout: 15000 });
  160 |             await header.waitFor({ state: 'visible' });
  161 |             const items = header.locator('button, a, [title], [aria-label],[name]');
  162 |             const count = await items.count();
  163 |             console.log(` Total header items: ${count}`);
  164 |             for (let i = 0; i < count; i++) 
  165 |             {
  166 |                 const el = items.nth(i);
  167 |                 let text =
  168 |                     (await el.innerText().catch(() => '')) ||
  169 |                     (await el.getAttribute('title').catch(() => '')) ||
  170 |                     (await el.getAttribute('aria-label').catch(() => ''))||
  171 |                     (await el.getAttribute('name').catch(() => ''));
  172 |                 if (!text) continue;
  173 |                 console.log(`Item ${i + 1}: ${text}`);
  174 |                 if (text.includes(value)) 
  175 |                 {
  176 |                     console.log(`Clicking: ${text}`);
  177 |                     await el.click();
  178 |                     return;
  179 |                 }
  180 |             }
> 181 |             throw new Error(` "${value}" not found in header`);
      |                   ^ Error:  "New" not found in header
  182 |     }
  183 | 
  184 |     async picklist(inputSelector, value) {
  185 |         const input = typeof inputSelector === 'string'? this.page.locator(inputSelector): inputSelector;
  186 |         await input.waitFor({ state: 'visible', timeout: 15000 });
  187 |         await input.click();
  188 |         console.log(`Clicked dropdown: ${inputSelector}`);
  189 |         // Options render in a listbox; use the visible one (only one is open at a time)
  190 |         const option = this.page.locator('lightning-base-combobox-item:visible, [role="listbox"]:visible [role="option"]')
  191 |             .filter({ has: this.page.locator(`[title="${value}"]`) }).first();
  192 | 
  193 |         // Fallback: match by exact visible text if no title attribute exists
  194 |         const optionByText = this.page.getByRole('option', { name: value, exact: true }).first();
  195 |         const target = (await option.count()) > 0 ? option : optionByText;
  196 |         await target.waitFor({ state: 'visible', timeout: 15000 });
  197 |         await target.scrollIntoViewIfNeeded();
  198 |         await target.click();
  199 |         console.log(`Selected: ${value}`);
  200 |     }
  201 | 
  202 |     async clickStandardButton(objectName, buttonName) 
  203 |     {
  204 |         const locator = `//li[contains(@data-target-selection-name,"${objectName}.${buttonName}")]//button`;
  205 |         await this.page.locator(locator).waitFor({ state: 'visible', timeout: 30000 });
  206 |         await this.page.waitForLoadState('domcontentloaded');
  207 |         await this.page.waitForTimeout(1000);
  208 |         await this.page.locator(locator).click();
  209 |         //await this.clickStandardButton('Opportunity', 'SaveEdit');
  210 |         //await this.clickStandardButton('Opportunity', 'SaveAndNew');
  211 |         //await this.clickStandardButton('Opportunity', 'CancelEdit');
  212 |     }
  213 | 
  214 |     async clickNewButton()  
  215 |     {
  216 |         await this.HeaderActions('New');
  217 |     }
  218 | 
  219 | }
  220 | export default CommonMethods;
```
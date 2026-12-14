NOW=$(date +"%m-%d-%y-%H-%M")
npx linkinator http://localhost:3000 --recurse -f json --skip "^(?!http://localhost:3000)" > "./reports/unfiltered/error_report_$NOW.json"
jq "(.links | map(select(.state == \"BROKEN\")))" ./reports/unfiltered/error_report_$NOW.json > ./reports/filtered/filtered_error_report_$NOW.json
echo "Filtered report is located in ./reports/filtered/filtered_error_report_$NOW.json"
#!/bin/sh

vars=$(printenv)

# # replacing Vite's static env vars with injected one
find "/app/dist" -type f -name "*.js" | while read file; do
    for var in $vars; do
        # only replace VITE_ vars
        var_name=$(echo $var | cut -d= -f1)
        var_value="\"$(echo $var | cut -d= -f2)\""

        if [[ $var_name != "VITE_"* ]]; then
            continue
        fi

        # read the file content
        content=$(cat "$file")

        # replace the pattern 'var_name:""' with 'var_name:"var_value"'
        content=$(echo "$content" | awk -v var_name="$var_name" -v var_value="$var_value" '{gsub(var_name ":\"\"", var_name ":" var_value); print}')

        # write the modified content back to the file
        echo "$content" > "$file"
    done
done

exec "$@"
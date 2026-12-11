use jsonschema::JSONSchema;
use serde_json::Value;

use super::errors::SchemaValidationError;

pub fn validate_migration_record(
    schema: &Value,
    record: &Value,
) -> bool {

    let validator =
        match JSONSchema::compile(schema)
        {
            Ok(v) => v,
            Err(_) => return false,
        };

    validator.is_valid(record)
}

pub fn validate_migration_record_with_errors(
    schema: &Value,
    record: &Value,
) -> Result<(), Vec<String>> {

    let validator =
        JSONSchema::compile(schema)
            .map_err(|err| {
                vec![err.to_string()]
            })?;

    match validator.validate(record) {

        Ok(_) => Ok(()),

        Err(errors) => {

            let messages =
                errors
                    .map(|err| err.to_string())
                    .collect();

            Err(messages)
        }
    }
}

pub fn load_migration_schema()
    -> Result<Value, SchemaValidationError>
{
    serde_json::from_str(
        include_str!(
            "../../../schemas/migration-record.schema.json"
        )
    )
    .map_err(|err| {
        SchemaValidationError::InvalidSchema(
            err.to_string()
        )
    })
}

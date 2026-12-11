#[cfg(test)]
mod tests {

    use jsonschema::JSONSchema;
    use serde_json::{json, Value};

    #[test]
    fn validate_against_schema() {

        let schema: Value =
            serde_json::from_str(
                include_str!(
                    "../schemas/migration-record.schema.json"
                )
            )
            .unwrap();

        let compiled =
            JSONSchema::compile(&schema)
            .unwrap();

        let instance = json!({
            "schema_version": "1.0",
            "migration_id": "MIG-2026-0001",
            "source_version": "1.0",
            "target_version": "2.0",
            "timestamp": "2026-10-29T10:15:32Z",
            "status": "success"
        });

        assert!(
            compiled
                .is_valid(&instance)
        );
    }
}

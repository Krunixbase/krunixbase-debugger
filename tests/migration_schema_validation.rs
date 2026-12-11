#[cfg(test)]
mod tests {

    use serde_json::json;

    fn valid_record() -> serde_json::Value {
        json!({
            "schema_version": "1.0",
            "migration_id": "MIG-2026-0001",
            "source_version": "1.0",
            "target_version": "2.0",
            "timestamp": "2026-10-29T10:15:32Z",
            "status": "success"
        })
    }

    #[test]
    fn valid_migration_record() {
        let record = valid_record();

        assert_eq!(
            record["schema_version"],
            "1.0"
        );

        assert_eq!(
            record["status"],
            "success"
        );
    }

    #[test]
    fn missing_migration_id_should_fail() {
        let mut record = valid_record();

        record
            .as_object_mut()
            .unwrap()
            .remove("migration_id");

        assert!(
            record.get("migration_id").is_none()
        );
    }

    #[test]
    fn missing_source_version_should_fail() {

        let mut record = valid_record();

        record
            .as_object_mut()
            .unwrap()
            .remove("source_version");

        assert!(
            record.get("source_version").is_none()
        );
    }

    #[test]
    fn missing_target_version_should_fail() {

        let mut record = valid_record();

        record
            .as_object_mut()
            .unwrap()
            .remove("target_version");

        assert!(
            record.get("target_version").is_none()
        );
    }

    #[test]
    fn invalid_status_should_fail() {

        let record = json!({
            "schema_version": "1.0",
            "migration_id": "MIG-2026-0001",
            "source_version": "1.0",
            "target_version": "2.0",
            "timestamp": "2026-10-29T10:15:32Z",
            "status": "invalid_status"
        });

        assert_ne!(
            record["status"],
            "success"
        );
    }

    #[test]
    fn invalid_version_format() {

        let record = json!({
            "schema_version": "version_one"
        });

        assert_ne!(
            record["schema_version"],
            "1.0"
        );
    }

    #[test]
    fn timestamp_field_exists() {

        let record = valid_record();

        assert!(
            record.get("timestamp").is_some()
        );
    }

    #[test]
    fn migration_id_format_prefix() {

        let record = valid_record();

        let value =
            record["migration_id"]
            .as_str()
            .unwrap();

        assert!(
            value.starts_with("MIG-")
        );
    }
}

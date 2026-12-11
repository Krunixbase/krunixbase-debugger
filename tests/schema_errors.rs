use serde_json::json;

use krunixbase_debugger::core::schema::{
    SchemaValidationError,
    ValidationIssue,
    ValidationSeverity,
};

#[test]
fn schema_load_error_display() {

    let error =
        SchemaValidationError::SchemaLoadError(
            "file not found".into()
        );

    let text = error.to_string();

    assert!(
        text.contains("Schema load error")
    );
}

#[test]
fn schema_compile_error_display() {

    let error =
        SchemaValidationError::SchemaCompileError(
            "invalid schema".into()
        );

    let text = error.to_string();

    assert!(
        text.contains("Schema compile error")
    );
}

#[test]
fn validation_failed_display() {

    let errors =
        vec![
            ValidationIssue {
                severity:
                    ValidationSeverity::Error,
                path: "/status".into(),
                message:
                    "invalid enum value".into(),
            }
        ];

    let error =
        SchemaValidationError::ValidationFailed(
            errors
        );

    let text = error.to_string();

    assert!(
        text.contains(
            "validation issue"
        )
    );

    assert!(
        text.contains(
            "/status"
        )
    );
}

#[test]
fn invalid_json_generates_load_error() {

    let invalid_json =
        "{ invalid json }";

    let result =
        load_schema_from_str(
            invalid_json
        );

    assert!(
        matches!(
            result,
            Err(
                SchemaValidationError::
                    SchemaLoadError(_)
            )
        )
    );
}

#[test]
fn invalid_schema_generates_compile_error() {

    let schema = json!({
        "type": 123
    });

    let result =
        compile_schema(
            &schema
        );

    assert!(
        matches!(
            result,
            Err(
                SchemaValidationError::
                    SchemaCompileError(_)
            )
        )
    );
}

#[test]
fn missing_required_field_generates_validation_error() {

    let schema =
        SchemaRegistry::migration_schema();

    let record = json!({
        "schema_version": "1.0"
    });

    let result =
        validate_migration_record(
            &schema,
            &record
        );

    assert!(
        matches!(
            result,
            Err(
                SchemaValidationError::
                    ValidationFailed(_)
            )
        )
    );
}

#[test]
fn validation_collects_multiple_errors() {

    let schema =
        SchemaRegistry::migration_schema();

    let record = json!({
        "status": "invalid"
    });

    let result =
        validate_migration_record(
            &schema,
            &record
        );

    if let Err(
        SchemaValidationError::ValidationFailed(
            errors
        )
    ) = result {

        assert!(
            !errors.is_empty()
        );
    } else {

        panic!(
            "expected validation error"
        );
    }
}

#[test]
fn validation_issue_severity_error() {

    let issue =
        ValidationIssue {

            severity:
                ValidationSeverity::Error,

            path: "/status".into(),

            message:
                "invalid".into(),
        };

    match issue.severity {

        ValidationSeverity::Error => {},

        _ => panic!(
            "unexpected severity"
        ),
    }
}

#[test]
fn formatted_report_contains_errors() {

    let issue =
        ValidationIssue {

            severity:
                ValidationSeverity::Error,

            path: "/status".into(),

            message:
                "invalid".into(),
        };

    let error =
        SchemaValidationError::ValidationFailed(
            vec![issue]
        );

    let report =
        format_validation_report(
            &error
        );

    assert!(
        report.contains(
            "ERROR"
        )
    );

    assert!(
        report.contains(
            "/status"
        )
    );
}

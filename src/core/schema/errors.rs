use std::fmt;

#[derive(Debug)]
pub enum SchemaValidationError {
    InvalidSchema(String),
    InvalidRecord(String),
}

impl fmt::Display for SchemaValidationError {
    fn fmt(
        &self,
        f: &mut fmt::Formatter<'_>,
    ) -> fmt::Result {

        match self {

            Self::InvalidSchema(msg) => {
                write!(
                    f,
                    "Invalid schema: {}",
                    msg
                )
            }

            Self::InvalidRecord(msg) => {
                write!(
                    f,
                    "Invalid record: {}",
                    msg
                )
            }
        }
    }
}

impl std::error::Error
    for SchemaValidationError {}

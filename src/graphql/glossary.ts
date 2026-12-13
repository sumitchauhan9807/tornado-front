import { gql } from '@apollo/client';

export const GLOSSARY_QUERY = gql`
  query BlockHeading {
    voipGlossary {
      blockHeading {
        heading
        description
        SubHeading
      }
      content
    }
  }
`;

import { gql } from '@apollo/client';
import { ANIMATION_CONTENT_FRAGMENT } from './animations';

export const COMPANY_QUERY = gql`
  query Companies($slug: String!) {
    companies(filters: { slug: { eq: $slug } }) {
      content {
        ... on ComponentHeroHero1 {
          bottomLists {
            text
          }

          content

          fancyHeading {
            text
            type
          }

          topHeading

          heroButtons {
            button {
              text
              link
            }
          }

          animation {
            content {
              ...AnimationContentFields
              ...AnimationType2Fields
              ...AnimationType3Fields
              ...AnimationType4Fields
              ...AnimationType5Fields
              ...AnimationType6Fields
              ...AnimationType7Fields
              ...AnimationType8Fields
            }
          }
        }
        ... on ComponentCommonServicesLists1 {
          blockHeading {
            SubHeading
            description
            heading
          }
          descriptionLists {
            content
            heading
            svg
            tags_link
          }
          servicesLayoutType: layoutType
          listsPerRow
        }

        ... on ComponentCommonDescriptionListsBasic {
          blockHeading {
            SubHeading
            description
            heading
          }
          descriptionLayoutType: layoutType
          lists {
            text
          }
        }

        ... on ComponentCommonContact {
          blockHeading {
            heading
            description
            SubHeading
          }
          contactCards {
            text
            svg
            number
            heading
          }
        }
        ... on ComponentTestimonialsTestimonials {
          blockHeading {
            heading
            description
            SubHeading
          }
          testimonialData {
            description
            heading
            preHeading
            user
            testimonialStats {
              value
              text
            }
          }
        }

        ... on ComponentCommonTeam {
          blockHeading {
            heading
            SubHeading
            description
          }
          teamMembers {
            description
            name
            designation
            image {
              url
            }
          }
        }
        ... on ComponentCommonDetailsCard {
          heading
          cardInfo {
            title
            info
          }
        }

        ... on ComponentCommonFaq {
          blockHeading {
            SubHeading
            description
            heading
          }
          qna {
            answer
            question
          }
          is_open
        }

        ... on ComponentCommonContactForm {
          action
          heading
          subText
          buttonText
        }
      }
    }
  }

  ${ANIMATION_CONTENT_FRAGMENT}
`;

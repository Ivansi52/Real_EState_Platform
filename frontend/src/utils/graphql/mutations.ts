import { gql } from '@apollo/client';

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phone
        avatar
        role
        isVerified
        createdAt
      }
    }
  }
`;

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phone
        avatar
        role
        isVerified
        createdAt
      }
    }
  }
`;

export const GOOGLE_AUTH = gql`
  mutation GoogleAuth($input: GoogleAuthInput!) {
    googleAuth(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phone
        avatar
        role
        isVerified
        createdAt
      }
    }
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($firstName: String, $lastName: String, $phone: String, $avatar: String) {
    updateProfile(firstName: $firstName, lastName: $lastName, phone: $phone, avatar: $avatar) {
      id
      email
      firstName
      lastName
      phone
      avatar
      role
      isVerified
      updatedAt
    }
  }
`;

export const CREATE_PROPERTY = gql`
  mutation CreateProperty($input: PropertyInput!) {
    createProperty(input: $input) {
      id
      title
      description
      price
      type
      status
      bedrooms
      bathrooms
      area
      address
      city
      state
      zipCode
      images
      features
      createdAt
      agent {
        id
        firstName
        lastName
      }
    }
  }
`;

export const UPDATE_PROPERTY = gql`
  mutation UpdateProperty($id: ID!, $input: PropertyInput!) {
    updateProperty(id: $id, input: $input) {
      id
      title
      description
      price
      type
      status
      bedrooms
      bathrooms
      area
      address
      city
      state
      zipCode
      images
      features
      updatedAt
    }
  }
`;

export const DELETE_PROPERTY = gql`
  mutation DeleteProperty($id: ID!) {
    deleteProperty(id: $id)
  }
`;

export const TOGGLE_FAVORITE = gql`
  mutation ToggleFavorite($propertyId: ID!) {
    toggleFavorite(propertyId: $propertyId) {
      id
      property {
        id
        title
        price
        city
        state
        images
      }
      createdAt
    }
  }
`;

export const REMOVE_FAVORITE = gql`
  mutation RemoveFavorite($id: ID!) {
    removeFavorite(id: $id)
  }
`;

export const CREATE_REVIEW = gql`
  mutation CreateReview($input: ReviewInput!) {
    createReview(input: $input) {
      id
      rating
      comment
      createdAt
      user {
        id
        firstName
        lastName
        avatar
      }
      property {
        id
        title
      }
    }
  }
`;

export const UPDATE_REVIEW = gql`
  mutation UpdateReview($id: ID!, $input: ReviewInput!) {
    updateReview(id: $id, input: $input) {
      id
      rating
      comment
      updatedAt
    }
  }
`;

export const DELETE_REVIEW = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id)
  }
`;

export const SEND_MESSAGE = gql`
  mutation SendMessage($input: MessageInput!) {
    sendMessage(input: $input) {
      id
      subject
      content
      createdAt
      sender {
        id
        firstName
        lastName
        avatar
      }
      receiver {
        id
        firstName
        lastName
        avatar
      }
      property {
        id
        title
      }
    }
  }
`;

export const MARK_MESSAGE_AS_READ = gql`
  mutation MarkMessageAsRead($id: ID!) {
    markMessageAsRead(id: $id) {
      id
      isRead
    }
  }
`;

export const DELETE_MESSAGE = gql`
  mutation DeleteMessage($id: ID!) {
    deleteMessage(id: $id)
  }
`;

// Admin mutations
export const UPDATE_USER_ROLE = gql`
  mutation UpdateUserRole($userId: ID!, $role: UserRole!) {
    updateUserRole(userId: $userId, role: $role) {
      id
      email
      firstName
      lastName
      role
      updatedAt
    }
  }
`;

export const UPDATE_PROPERTY_STATUS = gql`
  mutation UpdatePropertyStatus($propertyId: ID!, $status: PropertyStatus!) {
    updatePropertyStatus(propertyId: $propertyId, status: $status) {
      id
      title
      status
      updatedAt
    }
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($userId: ID!) {
    deleteUser(userId: $userId)
  }
`;
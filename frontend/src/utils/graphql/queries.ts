import { gql } from '@apollo/client';

export const GET_PROPERTIES = gql`
  query GetProperties($filters: PropertyFilters, $pagination: PaginationInput) {
    properties(filters: $filters, pagination: $pagination) {
      edges {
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
        latitude
        longitude
        images
        features
        yearBuilt
        parking
        petsAllowed
        furnished
        createdAt
        agent {
          id
          firstName
          lastName
          phone
          avatar
        }
        stats {
          favoritesCount
          reviewsCount
          averageRating
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const GET_PROPERTY = gql`
  query GetProperty($id: ID!) {
    property(id: $id) {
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
      latitude
      longitude
      images
      features
      yearBuilt
      parking
      heating
      cooling
      petsAllowed
      furnished
      createdAt
      agent {
        id
        firstName
        lastName
        email
        phone
        avatar
      }
      stats {
        favoritesCount
        reviewsCount
        averageRating
      }
    }
  }
`;

export const GET_MY_PROPERTIES = gql`
  query GetMyProperties($pagination: PaginationInput) {
    myProperties(pagination: $pagination) {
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
      images
      createdAt
      stats {
        favoritesCount
        reviewsCount
        averageRating
      }
    }
  }
`;

export const GET_FAVORITE_PROPERTIES = gql`
  query GetFavoriteProperties($pagination: PaginationInput) {
    favoriteProperties(pagination: $pagination) {
      id
      title
      description
      price
      type
      bedrooms
      bathrooms
      area
      address
      city
      state
      images
      agent {
        id
        firstName
        lastName
        phone
      }
      stats {
        favoritesCount
        reviewsCount
        averageRating
      }
    }
  }
`;

export const GET_REVIEWS = gql`
  query GetReviews($propertyId: ID!, $pagination: PaginationInput) {
    reviews(propertyId: $propertyId, pagination: $pagination) {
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
    }
  }
`;

export const GET_MESSAGES = gql`
  query GetMessages($pagination: PaginationInput) {
    messages(pagination: $pagination) {
      id
      subject
      content
      isRead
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
        images
      }
    }
  }
`;

export const GET_UNREAD_MESSAGES_COUNT = gql`
  query GetUnreadMessagesCount {
    unreadMessagesCount
  }
`;

export const GET_USERS = gql`
  query GetUsers($pagination: PaginationInput) {
    users(pagination: $pagination) {
      id
      email
      firstName
      lastName
      phone
      avatar
      role
      isVerified
      createdAt
      _count {
        properties
        reviews
      }
    }
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      email
      firstName
      lastName
      phone
      avatar
      role
      isVerified
      createdAt
      properties {
        id
        title
        price
        type
        city
        state
        images
      }
      stats {
        propertiesCount
        reviewsCount
      }
    }
  }
`;
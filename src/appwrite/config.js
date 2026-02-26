import conf from "../conf/conf";
import { Client, Account, ID, Databases, Storage, Query } from "appwrite";

// Service class to interact with Appwrite backend for CRUD operations and file management.
export class Service {
  client = new Client(); // Appwrite client instance
  account; // Instance for managing user authentication
  databases; // Instance for managing database operations
  bucket; // Instance for managing storage bucket operations

  constructor() {
    // Initialize Appwrite client with endpoint and project ID
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client); // Initialize Account API
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // Sign up method
  async signUp(email, password) {
    try {
      const user = await this.account.create(ID.unique(), email, password);
      return user;
    } catch (error) {
      console.log("Appwrite Service :: signUp :: error", error);
      return null;
    }
  }

  // Login method
  async login(email, password) {
    try {
      const session = await this.account.createEmailPasswordSession(email, password);
      return session;
    } catch (error) {
      console.log("Appwrite Service :: login :: error", error);
      return null;
    }
  }

  // Logout method
  async logout() {
    try {
      await this.account.deleteSession('current'); // Logout current session
    } catch (error) {
      console.log("Appwrite Service :: logout :: error", error);
    }
  }

  // Fetch current user details
  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("Appwrite Service :: getCurrentUser :: error", error);
      return null;
    }
  }

  // Create post
  async createPost({ title, slug, content, featuredImage, status, userId }) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        }
      );
    } catch (error) {
      console.log("Appwrite Service :: createPost :: error", error);
    }
  }

  // Update post
  async updatePost(slug, { title, content, featuredImage, status }) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        }
      );
    } catch (error) {
      console.log("Appwrite Service :: updatePost :: error", error);
    }
  }

  // Delete post
  async deletePost(slug) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.log("Appwrite Service :: deletePost :: error", error);
      return false;
    }
  }

  // Get a specific post
  async getPost(slug) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.log("Appwrite Service :: getPost :: error", error);
      return false;
    }
  }

  // Get all posts
  async getPosts(queries = [Query.equal("status", "active")]) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        queries
      );
    } catch (error) {
      console.log("Appwrite Service :: getPosts :: error", error);
      return false;
    }
  }

  // Upload a file
  async fileUpload(file) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.log("Appwrite Service :: fileUpload :: error", error);
      return false;
    }
  }

  // Delete file
  async deleteFile(fileId) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
      return true;
    } catch (error) {
      console.log("Appwrite Service :: deleteFile :: error", error);
      return false;
    }
  }

  // Get file preview
  async getFilePreview(fileId) {
    const user = await this.getCurrentUser();
    if (!user) {
      console.log("User not authenticated");
      return null; // Or redirect to login page
    }

    try {
      return await this.bucket.getFilePreview(conf.appwriteBucketId, fileId);
    } catch (error) {
      console.log("Appwrite Service :: getFilePreview :: error", error);
    }
  }
}

// Export an instance of the Service class for use in the application.
const service = new Service();

export default service;

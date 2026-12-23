package com.demo.ecommerce_web_service_api.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;

@Document("categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Category {
  @Id
  private String id;

  @Field("category_id")
  private String categoryId;

  @Field("category_name")
  private String categoryName;

  @Field("category_image")
  private String categoryImage;

  @Field("created_at")
  @CreatedDate
  private LocalDateTime createdAt;

  @Field("updated_at")
  @LastModifiedDate
  private LocalDateTime updatedAt;
}

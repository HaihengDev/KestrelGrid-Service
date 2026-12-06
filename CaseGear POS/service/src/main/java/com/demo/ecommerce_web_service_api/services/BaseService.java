package com.demo.ecommerce_web_service_api.services;

import com.demo.ecommerce_web_service_api.exceptions.ResourceNotFoundException;
import com.demo.ecommerce_web_service_api.repositories.BaseRepository;

import java.util.List;

public abstract class BaseService<T> {
  protected final BaseRepository<T> repository;

  protected BaseService(BaseRepository<T> repository) {
    this.repository = repository;
  }

  public List<T> getAll() {
    return repository.findAll();
  }

  public T getById(String id) {
    return repository.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Product not found."));
  }

  public T create(T data){
    return repository.save(data);
  }

  public T update(String id, T newData) {
    T existingData = getById(id);

    return repository.save(newData);
  }

  public void delete(String id) {
    T data = getById(id);

    repository.delete(data);
  }
}

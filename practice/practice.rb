class Animal
  def speak
    "speak"
  end
end
class Dog < Animal
end

dog = Dog.new
puts dog.speak  # Output: speak